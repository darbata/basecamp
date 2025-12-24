import {Button} from "@/components/ui/button";
import {useRouter} from "next/router";

export function ConnectGithub() {

    const router = useRouter();

    const handleClick = () => {
        router.push("/github");
    }

    return (
        <Button onClick={handleClick}>
            Connect Github
        </Button>
    )

}