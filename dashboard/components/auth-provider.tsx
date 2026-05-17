'use client';

import { usePathname, useRouter } from 'next/navigation';
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { apiClient } from '@/lib/api-client';
import { clearStoredSession, getStoredSession, saveStoredSession } from '@/lib/auth-storage';
import { AuthSession, AuthUser, LoginInput } from '@/lib/auth-types';

type AuthContextValue = {
  user: AuthUser | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const LOGIN_ROUTE = '/login';

export function AuthProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedSession = getStoredSession();

    if (storedSession) {
      apiClient.setAccessToken(storedSession.accessToken);
      setSession(storedSession);
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    apiClient.setUnauthorizedHandler(() => {
      apiClient.setAccessToken(null);
      clearStoredSession();
      setSession(null);
      if (pathname !== LOGIN_ROUTE) {
        router.replace(LOGIN_ROUTE);
      }
    });
    return () => apiClient.setUnauthorizedHandler(null);
  }, [pathname, router]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      accessToken: session?.accessToken ?? null,
      isLoading,
      isAuthenticated: Boolean(session?.accessToken),
      login: async (input: LoginInput) => {
        const loginResponse = await apiClient.login(input);
        const nextSession: AuthSession = {
          user: loginResponse.user,
          accessToken: loginResponse.accessToken,
        };

        apiClient.setAccessToken(nextSession.accessToken);
        saveStoredSession(nextSession);
        setSession(nextSession);
      },
      logout: () => {
        apiClient.setAccessToken(null);
        clearStoredSession();
        setSession(null);
      },
    }),
    [isLoading, session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
