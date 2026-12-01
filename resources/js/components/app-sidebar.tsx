import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, BookOpenText, Feather, Library, Package, Star, Tag, Truck, Users, Warehouse } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Books',
        url: '/books',
        icon: Library,
    },
    {
        title: 'Authors',
        url: '/authors',
        icon: Feather,
    },
    {
        title: 'Publishers',
        url: '/publishers',
        icon: BookOpenText,
    },
    {
        title: 'Genres',
        url: '/genres',
        icon: Tag,
    },
    {
        title: 'Author profiles',
        url: '/author_profiles',
        icon: Users,
    },
    {
        title: 'Book genres',
        url: '/book_genres',
        icon: BookOpen,
    },
    {
        title: 'Managers',
        url: '/managers',
        icon: Users,
    },
    {
        title: 'Products',
        url: '/products',
        icon: Package,
    },
    {
        title: 'Reviews',
        url: '/reviews',
        icon: Star,
    },
    {
        title: 'Warehouses',
        url: '/warehouses',
        icon: Warehouse,
    },
    {
        title: 'Suppliers',
        url: '/suppliers',
        icon: Truck,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/books" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}