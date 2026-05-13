'use client';

import { ReactNode } from 'react';
import { ProtectedRoute } from '@/components/protected-route';
import { useAuth } from '@/components/auth-provider';

export function AdminOnlyRoute({ children }: { children: ReactNode }) {
  const { isLoading, user } = useAuth();

  return (
    <ProtectedRoute>
      {isLoading ? null : user?.role === 'super_admin' ? (
        children
      ) : (
        <main className="centered-page">You do not have permission to access this page.</main>
      )}
    </ProtectedRoute>
  );
}
