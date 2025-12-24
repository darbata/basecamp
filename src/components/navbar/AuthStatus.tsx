"use client";

import {useAuth} from "react-oidc-context";
import Profile from "@/components/navbar/Profile";
import {Button} from "@/components/ui/button";

export default function AuthStatus() {
    const auth = useAuth();

    if (auth.isAuthenticated) {
        console.log(auth.user?.profile?.name)
        return (
            <Profile />
        );
    }

    return (
        <Button onClick={() => auth.signinPopup()}>Sign in</Button>
    )
}