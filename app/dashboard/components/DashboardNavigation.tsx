import {
  ClipboardList,
  Heart,
  HomeIcon,
  LayoutDashboard,
  PlusCircle,
  UserRound,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react"

export type DashboardRole = "customer" | "owner" | "admin"

export type DashboardNavItem = {
  label: string
  href: string
  icon: LucideIcon
}

export const dashboardNavigation: Record<DashboardRole, DashboardNavItem[]> = {
  customer: [
    { label: "Home", href: "/", icon: HomeIcon },
    { label: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    {
      label: "My Rentals",
      href: "/dashboard/customer/rentals",
      icon: ClipboardList,
    },
    {
      label: "My Favorites",
      href: "/dashboard/customer/favorites",
      icon: Heart,
    },
    {
      label: "My Profile",
      href: "/dashboard/customer/profile",
      icon: UserRound,
    },
  ],
  owner: [
    { label: "Home", href: "/", icon: HomeIcon },
    { label: "Overview", href: "/dashboard/owner", icon: LayoutDashboard },
    {
      label: "Add Equipment",
      href: "/dashboard/owner/equipment/new",
      icon: PlusCircle,
    },
    { label: "My Equipment", href: "/dashboard/owner/my-equipment", icon: Wrench },
    {
      label: "My Equipment Rentals",
      href: "/dashboard/owner/rentals",
      icon: ClipboardList,
    },
    { label: "My Profile", href: "/dashboard/owner/profile", icon: UserRound },
  ],
  admin: [
    { label: "Home", href: "/", icon: HomeIcon },
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "All Users", href: "/dashboard/admin/users", icon: Users },
    {
      label: "All Equipment",
      href: "/dashboard/admin/equipment",
      icon: Wrench,
    },
    {
      label: "All Rentals",
      href: "/dashboard/admin/rentals",
      icon: ClipboardList,
    },
    { label: "My Profile", href: "/dashboard/admin/profile", icon: UserRound },
  ],
}

export function getDashboardPageTitle(role: DashboardRole, pathname: string) {
  const currentPage = dashboardNavigation[role].find(
    (item) => item.href === pathname
  )

  return currentPage?.label ?? "Dashboard"
}
