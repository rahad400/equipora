import {
  BarChart3,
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
    { label: "Dashboard", href: "/dashboard/customer", icon: LayoutDashboard },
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
    { label: "Dashboard", href: "/dashboard/owner", icon: LayoutDashboard },
    {
      label: "Add Equipment",
      href: "/dashboard/owner/equipment/new",
      icon: PlusCircle,
    },
    {
      label: "My Equipment",
      href: "/dashboard/owner/my-equipment",
      icon: Wrench,
    },
    {
      label: "My Equipment Rental",
      href: "/dashboard/owner/rentals",
      icon: ClipboardList,
    },
    { label: "My Profile", href: "/dashboard/owner/profile", icon: UserRound },
  ],
  admin: [
    { label: "Home", href: "/", icon: HomeIcon },
    { label: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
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
    {
      label: "Analytics",
      href: "/dashboard/admin/analytics",
      icon: BarChart3,
    },
    { label: "My Profile", href: "/dashboard/admin/profile", icon: UserRound },
  ],
}

// The dashboard home href ("/dashboard/admin") is a prefix of every other
// page in that panel, so it should only count as active on its exact path.
// Other items also stay active on their nested pages (for example an
// equipment edit page keeps "All Equipment" highlighted).
export function isDashboardNavItemActive(
  role: DashboardRole,
  itemHref: string,
  pathname: string
) {
  if (itemHref === "/" || itemHref === `/dashboard/${role}`) {
    return pathname === itemHref
  }

  return pathname === itemHref || pathname.startsWith(`${itemHref}/`)
}

export function getDashboardPageTitle(role: DashboardRole, pathname: string) {
  // Prefer the longest matching href so nested pages keep the title of
  // their parent section.
  let bestMatch: DashboardNavItem | undefined

  for (const item of dashboardNavigation[role]) {
    if (!isDashboardNavItemActive(role, item.href, pathname)) {
      continue
    }

    if (!bestMatch || item.href.length > bestMatch.href.length) {
      bestMatch = item
    }
  }

  return bestMatch?.label ?? "Dashboard"
}
