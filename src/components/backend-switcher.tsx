/**
 * Backend Switcher Component
 * Allows users to switch between FastAPI, Django, and Spring Boot backends
 */

'use client';

import React, { useState, useEffect } from 'react';
import { useBackendSwitcher } from '@/hooks/use-api';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Loader2, Server, CheckCircle, AlertCircle, Activity } from 'lucide-react';

interface BackendHealth {
  backend: string;
  status: 'healthy' | 'unhealthy' | 'error' | 'checking';
  lastChecked: Date;
  responseTime?: number;
}

interface BackendStatusProps {
  backend: string;
  health: BackendHealth;
}

function BackendStatus({ backend, health }: BackendStatusProps) {
  const getStatusColor = () => {
    switch (health.status) {
      case 'healthy':
        return 'bg-green-500';
      case 'unhealthy':
        return 'bg-red-500';
      case 'error':
        return 'bg-orange-500';
      case 'checking':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusIcon = () => {
    switch (health.status) {
      case 'healthy':
        return <CheckCircle className="h-4 w-4" />;
      case 'unhealthy':
        return <AlertCircle className="h-4 w-4" />;
      case 'error':
        return <AlertCircle className="h-4 w-4" />;
      case 'checking':
        return <Loader2 className="h-4 w-4 animate-spin" />;
      default:
        return <Server className="h-4 w-4" />;
    }
  };

  const getStatusText = () => {
    switch (health.status) {
      case 'healthy':
        return 'Online';
      case 'unhealthy':
        return 'Offline';
      case 'error':
        return 'Error';
      case 'checking':
        return 'Checking...';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="flex items-center space-x-2 p-2 rounded-lg border">
      <div className={`w-2 h-2 rounded-full ${getStatusColor()}`} />
      {getStatusIcon()}
      <span className="text-sm font-medium">{backend}</span>
      <Badge variant="outline" className="text-xs">
        {getStatusText()}
      </Badge>
      {health.responseTime && (
        <span className="text-xs text-gray-500">
          {health.responseTime}ms
        </span>
      )}
    </div>
  );
}

export function BackendSwitcher() {
  const { backends, currentBackend, switchBackend } = useBackendSwitcher();
  const [backendHealth, setBackendHealth] = useState<Record<string, BackendHealth>>({});
  const [isExpanded, setIsExpanded] = useState(false);

  // Check health of all backends
  const checkBackendHealth = async (backendType: string, baseUrl: string) => {
    setBackendHealth(prev => ({
      ...prev,
      [backendType]: {
        ...prev[backendType],
        status: 'checking',
        lastChecked: new Date(),
      },
    }));

    const startTime = Date.now();

    try {
      const response = await fetch(`${baseUrl}/api/health`, {
        method: 'GET',
        signal: AbortSignal.timeout(5000),
      });

      const responseTime = Date.now() - startTime;

      if (response.ok) {
        setBackendHealth(prev => ({
          ...prev,
          [backendType]: {
            backend: backendType,
            status: 'healthy',
            lastChecked: new Date(),
            responseTime,
          },
        }));
      } else {
        setBackendHealth(prev => ({
          ...prev,
          [backendType]: {
            backend: backendType,
            status: 'unhealthy',
            lastChecked: new Date(),
            responseTime,
          },
        }));
      }
    } catch (error) {
      setBackendHealth(prev => ({
        ...prev,
        [backendType]: {
          backend: backendType,
          status: 'error',
          lastChecked: new Date(),
        },
      }));
    }
  };

  // Check health on mount and periodically
  useEffect(() => {
    // Initial health check
    Object.entries(backends).forEach(([type, config]) => {
      checkBackendHealth(type, config.baseUrl);
    });

    // Periodic health check
    const interval = setInterval(() => {
      Object.entries(backends).forEach(([type, config]) => {
        checkBackendHealth(type, config.baseUrl);
      });
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [backends]);

  const handleBackendSwitch = (backendType: string) => {
    if (backendType !== currentBackend.type) {
      switchBackend(backendType as any);
    }
  };

  const allHealthy = Object.values(backendHealth).every(
    health => health.status === 'healthy'
  );

  const someUnhealthy = Object.values(backendHealth).some(
    health => health.status === 'unhealthy' || health.status === 'error'
  );

  return (
    <div className="space-y-4">
      {/* Status Summary */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Backend Status</CardTitle>
              <CardDescription>
                Current backend: <span className="font-semibold">{currentBackend.name}</span>
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <Activity className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        {isExpanded && (
          <CardContent>
            {/* Health Alerts */}
            {allHealthy && (
              <Alert className="mb-4">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>All backends are healthy</AlertTitle>
                <AlertDescription>
                  All three backends are online and responding normally.
                </AlertDescription>
              </Alert>
            )}

            {someUnhealthy && !allHealthy && (
              <Alert className="mb-4" variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Some backends are unhealthy</AlertTitle>
                <AlertDescription>
                  One or more backends are experiencing issues. Switch to a healthy backend if needed.
                </AlertDescription>
              </Alert>
            )}

            {/* Backend Selector */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Switch Backend</label>
              <Select
                value={currentBackend.type}
                onValueChange={handleBackendSwitch}
              >
                {Object.entries(backends).map(([type, config]) => (
                  <SelectItem key={type} value={type}>
                    <div className="flex items-center space-x-2">
                      <span>{config.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {type}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </Select>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Detailed Status */}
      {isExpanded && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Backend Details</CardTitle>
            <CardDescription>
              Real-time status and performance metrics for all backends
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(backends).map(([type, config]) => {
                const health = backendHealth[type] || {
                  backend: type,
                  status: 'checking',
                  lastChecked: new Date(),
                };

                const isActive = type === currentBackend.type;

                return (
                  <div
                    key={type}
                    className={`p-3 rounded-lg border ${
                      isActive ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <BackendStatus backend={config.name} health={health} />
                        {isActive && (
                          <Badge variant="default">Current</Badge>
                        )}
                      </div>
                      <div className="text-sm text-gray-600">
                        <div>{config.description}</div>
                        <div className="text-xs">
                          URL: <code className="text-xs">{config.baseUrl}</code>
                        </div>
                        <div className="text-xs">
                          Last checked: {health.lastChecked.toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Switch Buttons */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(backends).map(([type, config]) => {
          const health = backendHealth[type];
          const isActive = type === currentBackend.type;
          const isHealthy = health?.status === 'healthy';

          return (
            <Button
              key={type}
              variant={isActive ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleBackendSwitch(type)}
              disabled={!isHealthy}
              className="flex items-center space-x-2"
            >
              <span>{config.name}</span>
              {health?.status === 'healthy' ? (
                <CheckCircle className="h-3 w-3 text-green-500" />
              ) : (
                <AlertCircle className="h-3 w-3 text-red-500" />
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
}