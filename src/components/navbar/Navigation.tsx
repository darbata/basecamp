import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList, navigationMenuTriggerStyle
} from "@/components/ui/navigation-menu";
import Link from "next/link";

const links = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/events", label: "Event" },
];

export default function Navigation() {
    return (
        <div>
            <NavigationMenu>
                <NavigationMenuList className="gap-2">
                    {links.map((link) => (
                        <NavigationMenuItem key={link.label}>
                            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                                <Link href={link.href} passHref>
                                    {link.label}
                                </Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    ))}
                </NavigationMenuList>
            </NavigationMenu>
        </div>
    )
}