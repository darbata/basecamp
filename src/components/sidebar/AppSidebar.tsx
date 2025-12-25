import {
    Sidebar,
    SidebarContent, SidebarFooter,
    SidebarGroupContent,
    SidebarGroupLabel, SidebarHeader,
    SidebarMenu, SidebarMenuButton,
    SidebarMenuItem
} from "@/components/ui/sidebar";
import {Box, Calendar, CircleQuestionMark, Home, LucideIcon, MessageCircle} from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";
import {Separator} from "@/components/ui/separator";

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
        <Sidebar collapsible="none" className="h-screen py-4 px-4">

            <SidebarHeader className="flex pb-5">
                <Logo className="w-16" />
            </SidebarHeader>

            <SidebarContent >
                <SidebarMenu>
                    {items.map((item) => (
                        <SidebarMenuItem key={item.label} className="h-10 flex justify-center items-center">
                            <SidebarMenuButton asChild >
                                <Link className="text-muted-foreground text-sm font-medium" href={item.href} passHref>
                                    <div >
                                        {<item.icon size={20} />}
                                    </div>
                                    {<span>{item.label}</span>}
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter className="h-20 flex justify-center items-center p-0">
                <Separator className="w-full my-4" />
                <SidebarMenu>
                    <SidebarMenuItem className="h-10 flex justify-center items-center">
                        <SidebarMenuButton asChild >
                            <Link className="text-muted-foreground text-sm font-medium" href="#" passHref>
                                <div>
                                    <CircleQuestionMark size={20} />
                                </div>
                                <span>
                                    Help and Support
                                </span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>

        </Sidebar>
    )
}