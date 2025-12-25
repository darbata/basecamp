import {
    Sidebar,
    SidebarContent, SidebarFooter,
    SidebarGroupContent,
    SidebarGroupLabel, SidebarHeader,
    SidebarMenu, SidebarMenuButton,
    SidebarMenuItem
} from "@/components/ui/sidebar";
import {Box, Calendar, Home, LucideIcon, MessageCircle} from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";

type menuItem = {
    label: string; href: string;
    icon: LucideIcon;
}

const items : menuItem[] = [
    {
        label: "Home",
        href: "#",
        icon: Home
    },
    {
        label: "Projects",
        href: "#",
        icon: Box
    },
    {
        label: "Events",
        href: "#",
        icon: Calendar
    },
    {
        label: "Messages",
        href: "#",
        icon: MessageCircle
    },
]

export function AppSidebar() {
    return (
        <Sidebar collapsible="none" className="h-screen">
            <SidebarHeader>
                <div >
                    <Logo />
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {items.map((item) => (
                        <SidebarMenuItem key={item.label}>
                            <SidebarMenuButton asChild>
                                <Link href={item.href} passHref>
                                    {<item.icon />}
                                    {<span>{item.label}</span>}
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
            </SidebarFooter>
        </Sidebar>
    )
}