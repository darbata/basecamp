"use client";

import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList, navigationMenuTriggerStyle
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import {usePathname} from "next/navigation";

const links = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/events", label: "Events" },
    { href: "/profile", label: "Profile" },
];

export default function Navigation() {

    const pathname = usePathname();

    return (
        <div>
            <NavigationMenu>
                <NavigationMenuList className="gap-2">
                    {links.map((link) => {

                        const isActive = pathname === link.href;

                        return (
                            <NavigationMenuItem key={link.label}>
                                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()} active={isActive}>
                                    <Link
                                        href={link.href}
                                        passHref
                                        className={`font-semibold text-xl ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                                        {link.label}

                                    </Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                        )
                    })}
                </NavigationMenuList>
            </NavigationMenu>
        </div>
    )
}