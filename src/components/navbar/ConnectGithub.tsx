"use client";

import {Button} from "@/components/ui/button";
import {useRouter} from "next/navigation";
import {clientId} from "@/config/githubClientIdConfig";

export function ConnectGithub() {

    const router = useRouter();

    const handleClick = () => {
        router.push(`https://github.com/login/oauth/authorize?client_id=${clientId}`);
    }

    return (
        <Button onClick={handleClick}>
            Connect Github
        </Button>
    )

}