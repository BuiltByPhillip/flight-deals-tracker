// app/components/SessionProvider.tsx
'use client';

import React, {type ReactNode, createContext, useContext, useEffect } from 'react';
import {api} from '~/trpc/react';
import type {InferSelectModel} from 'drizzle-orm';
import { users } from '~/server/db/schema/users';
import { useRouter } from 'next/navigation';
import {useAuth} from "@clerk/nextjs";
import {useQueryClient} from "@tanstack/react-query";

// InferModel<'select'> gives you the shape coming back from your select queries
type DbUser = InferSelectModel<typeof users>;

const SessionContext = createContext<DbUser | null>(null);
export function useSession() {
    return useContext(SessionContext);
}

export function SessionProvider({ children }: { children: ReactNode }) {
    const { isLoaded, isSignedIn, userId } = useAuth();
    const qc = useQueryClient()

    const { data: user, isLoading, error } = api.user.getMe.useQuery(undefined, {
        enabled: isLoaded && isSignedIn,
        staleTime: Infinity,   // Cache for this browser session
        retry: false,
        refetchOnWindowFocus: false,
    });

    // On sign-out, clear cached user and let context fall back to null.
    useEffect(() => {
        if (isLoaded && !isSignedIn) {
            qc.removeQueries({ queryKey: [['user', 'getMe']] }); // wipe cached user
        }
    }, [isLoaded, isSignedIn, qc]);

    return (
        <SessionContext.Provider value={isSignedIn ? user ?? null : null}>
            {children}
        </SessionContext.Provider>
    );
}
