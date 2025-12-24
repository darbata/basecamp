import {Button, buttonVariants} from "@/components/ui/button";
import {ButtonGroup} from "@/components/ui/button-group";
import ThemeToggle from "@/components/ThemeToggle";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem, NavigationMenuLink,
    NavigationMenuList
} from "@/components/ui/navigation-menu";
import Link from "next/link";

const links = [
    {"href": "/", "label": "Home"},
    {"href": "/projects", "label": "Projects"},
    {"href": "/events", "label": "Event"},
]

export default function Navigation() {



    return (
        <div className="flex justify-between items-center w-full bg-background">
            <div>Basecamp Logo</div>
            <div>
                <NavigationMenu>
                    <NavigationMenuList className="flex-wrap gap-8">
                        {links.map((l) =>
                            <NavigationMenuItem key={l.label}>
                                <NavigationMenuLink>
                                    <Link href={l.href}>{l.label}</Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                        )}

                    </NavigationMenuList>
                </NavigationMenu>
            </div>
            <div className="flex justify-center items-center gap-2">
                <ThemeToggle />
                <Button variant="outline">Connect Github</Button>
                <Button variant="outline">Sign In</Button>
            </div>
        </div>

    )
}