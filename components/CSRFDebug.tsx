"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { authApi } from '@/lib/api-client';
import Cookies from 'js-cookie';

export const CSRFDebug = () => {
  const [debugInfo, setDebugInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testCSRF = async () => {
    setLoading(true);
    try {
      // Test CSRF initialization
      console.log('Testing CSRF initialization...');
      await authApi.initializeCSRF();
      
      // Get cookies
      const cookies = document.cookie;
      const xsrfToken = Cookies.get('XSRF-TOKEN');
      const laravelSession = Cookies.get('laravel_session');
      const sanctumToken = Cookies.get('sanctum_token');
      
      setDebugInfo({
        cookies,
        xsrfToken,
        laravelSession,
        sanctumToken,
        timestamp: new Date().toISOString()
      });
      
      console.log('CSRF Debug Info:', {
        cookies,
        xsrfToken,
        laravelSession,
        sanctumToken
      });
      
    } catch (error) {
      console.error('CSRF test failed:', error);
      setDebugInfo({
        error: error.message,
        timestamp: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  const testLogin = async () => {
    setLoading(true);
    try {
      const response = await authApi.login({
        email: 'test@example.com',
        password: 'Password123!'
      });
      
      setDebugInfo({
        loginResponse: response,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      console.error('Login test failed:', error);
      setDebugInfo({
        loginError: error.response?.data || error.message,
        timestamp: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>CSRF Debug Tool</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex space-x-4">
          <Button onClick={testCSRF} disabled={loading}>
            {loading ? 'Testing...' : 'Test CSRF Token'}
          </Button>
          <Button onClick={testLogin} disabled={loading} variant="outline">
            {loading ? 'Testing...' : 'Test Login'}
          </Button>
        </div>
        
        {debugInfo && (
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Debug Information:</h3>
            <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-auto">
              {JSON.stringify(debugInfo, null, 2)}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
