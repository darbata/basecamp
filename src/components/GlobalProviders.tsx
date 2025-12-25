"use client";

import {ThemeProvider} from "next-themes";
import {AuthProvider} from "react-oidc-context";
import {AuthConfig, cognitoAuthConfig} from "@/config/cognitoAuthConfig";
import {QueryClient} from "@tanstack/query-core";
import {QueryClientProvider} from "@tanstack/react-query";
import {SidebarProvider} from "@/components/ui/sidebar";

const authConfig: AuthConfig = cognitoAuthConfig;

const queryClient = new QueryClient();

export default function GlobalProviders(
    {children} : {children : React.ReactNode}
) {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider
                attribute="class"
                defaultTheme="light"
                enableSystem
                disableTransitionOnChange
            >
                <AuthProvider {...authConfig}>
                    <SidebarProvider>
                        {children}
                    </SidebarProvider>
                </AuthProvider>
            </ThemeProvider>
        </QueryClientProvider>
    )
}
