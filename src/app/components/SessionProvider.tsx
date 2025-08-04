// app/components/SessionProvider.tsx
'use client';

import React, {type ReactNode, createContext, useContext, useEffect } from 'react';
import {api} from '~/trpc/react';
import type {InferSelectModel} from 'drizzle-orm';
import { users } from '~/server/db/schema/users';
import { useRouter } from 'next/navigation';

// InferModel<'select'> gives you the shape coming back from your select queries
type DbUser = InferSelectModel<typeof users>;

const SessionContext = createContext<DbUser | null>(null);
export function useSession() {
    return useContext(SessionContext);
}

export function SessionProvider({ children }: { children: ReactNode }) {
    const router = useRouter();
    const { data: user, isLoading, error } = api.user.getMe.useQuery(undefined, {
        staleTime: Infinity,   // never refetch during this browser session
        retry: false,          // don’t retry on UNAUTHORIZED
    });

    return (
        <SessionContext.Provider value={user ?? null}>
            {children}
        </SessionContext.Provider>
    );
}
