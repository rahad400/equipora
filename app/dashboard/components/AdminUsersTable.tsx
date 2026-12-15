"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Loader2, Search } from "lucide-react"
import { toast } from "sonner"

import type { AdminUser } from "@/app/Types/dashboard"
import {
  DashboardEmpty,
  DashboardError,
  DashboardLoading,
  formatDate,
  tableCellClass,
  tableClass,
  tableHeadClass,
  tableWrapClass,
} from "@/app/dashboard/components/dashboard-ui"
import AdminConfirmDialog from "@/app/dashboard/components/AdminConfirmDialog"
import { getAdminUsers, updateUserRole } from "@/app/lib/actions/dashboard"
import { useSession } from "@/app/lib/client-auth"
import { Button } from "@/components/ui/button"
import UserAvatar from "@/components/shared/UserAvatar"

const roleOptions = [
  { value: "customer", label: "Customer" },
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
]

const searchInputClass =
  "h-10 w-full rounded-xl border border-border bg-background pr-3 pl-9 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/25"
const filterSelectClass =
  "h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/25 sm:w-auto"

// Role pill colors: brand blue for admin/owner, plain for customer.
function RoleBadge({ role }: { role: string }) {
  const value = (role || "customer").toLowerCase()
  let colorClass = "border-border bg-muted text-muted-foreground"
  if (value === "admin") {
    colorClass =
      "border-[#2563EB]/40 bg-[#2563EB]/10 text-[#2563EB] dark:text-[#93C5FD]"
  } else if (value === "owner") {
    colorClass =
      "border-[#2563EB]/25 bg-[#2563EB]/10 text-[#2563EB] dark:border-[#60A5FA]/40 dark:bg-[#2563EB]/15 dark:text-[#93C5FD]"
  }

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${colorClass}`}
    >
      {value}
    </span>
  )
}

export default function AdminUsersTable() {
  const { data: session } = useSession()
  const currentUserId = session?.user?.id

  const [users, setUsers] = useState<AdminUser[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [sortBy, setSortBy] = useState("newest")
  // Role change waiting for the admin to confirm it in the popup.
  const [pendingChange, setPendingChange] = useState<{
    user: AdminUser
    role: string
  } | null>(null)

  const loadUsers = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      setUsers(await getAdminUsers())
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load users right now."
      )
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const load = async () => {
      await loadUsers()
    }

    load()
  }, [loadUsers])

  // Apply the search text, role filter and sort choice to the full list.
  const visibleUsers = useMemo(() => {
    const searchText = search.trim().toLowerCase()

    const filtered = users.filter((user) => {
      const role = (user.role || "customer").toLowerCase()
      if (roleFilter !== "all" && role !== roleFilter) return false
      if (!searchText) return true
      return (
        user.name.toLowerCase().includes(searchText) ||
        user.email.toLowerCase().includes(searchText)
      )
    })

    // Copy before sorting so the original list order is not changed.
    const sorted = [...filtered]
    if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name))
    } else {
      sorted.sort((a, b) => {
        // Users without a join date always go last.
        if (!a.createdAt && !b.createdAt) return 0
        if (!a.createdAt) return 1
        if (!b.createdAt) return -1
        if (sortBy === "oldest") return a.createdAt.localeCompare(b.createdAt)
        return b.createdAt.localeCompare(a.createdAt)
      })
    }
    return sorted
  }, [users, search, roleFilter, sortBy])

  const roleCounts = useMemo(() => {
    const counts = { customer: 0, owner: 0, admin: 0 }
    for (const user of users) {
      const role = (user.role || "customer").toLowerCase()
      if (role === "owner") counts.owner += 1
      else if (role === "admin") counts.admin += 1
      else counts.customer += 1
    }
    return counts
  }, [users])

  function clearFilters() {
    setSearch("")
    setRoleFilter("all")
    setSortBy("newest")
  }

  // Picking a role only opens the confirmation popup. The select stays on
  // the current role until the admin confirms, so cancelling is automatic.
  function handleRoleSelect(user: AdminUser, role: string) {
    const userId = user._id || user.id
    if (!userId || role === (user.role || "customer")) return
    if (currentUserId && userId === currentUserId) return
    setPendingChange({ user, role })
  }

  async function confirmRoleChange() {
    if (!pendingChange || updatingId) return

    const { user, role } = pendingChange
    const userId = user._id || user.id
    if (!userId) return

    try {
      setUpdatingId(userId)
      await updateUserRole(userId, role)
      setUsers((current) =>
        current.map((item) =>
          (item._id || item.id) === userId ? { ...item, role } : item
        )
      )
      toast.success(
        `Role updated: ${user.name} is now ${role.charAt(0).toUpperCase() + role.slice(1)}.`
      )
      setPendingChange(null)
    } catch (updateError) {
      toast.error(
        updateError instanceof Error
          ? updateError.message
          : "Unable to update this user's role."
      )
    } finally {
      setUpdatingId(null)
    }
  }

  if (isLoading) {
    return <DashboardLoading />
  }

  if (error) {
    return <DashboardError message={error} onRetry={loadUsers} />
  }

  if (users.length === 0) {
    return <DashboardEmpty message="No registered users yet." />
  }

  return (
    <div className="space-y-4">
      {/* Search, filter and sort bar. Stacks on mobile. */}
      <div className="rounded-3xl border border-border bg-card p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative min-w-0 flex-1 sm:min-w-56">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or email..."
              aria-label="Search users by name or email"
              className={searchInputClass}
            />
          </div>
          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            aria-label="Filter users by role"
            className={filterSelectClass}
          >
            <option value="all">All roles</option>
            {roleOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            aria-label="Sort users"
            className={filterSelectClass}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {visibleUsers.length}
          </span>{" "}
          of {users.length} users · {roleCounts.customer} customers ·{" "}
          {roleCounts.owner} owners · {roleCounts.admin} admins
        </p>
      </div>

      {visibleUsers.length === 0 ? (
        <div className="space-y-3">
          <DashboardEmpty message="No users match your search or filter." />
          <div className="text-center">
            <Button
              type="button"
              variant="outline"
              onClick={clearFilters}
              className="h-10 rounded-lg px-4"
            >
              Clear search and filters
            </Button>
          </div>
        </div>
      ) : (
        <div className={tableWrapClass}>
          <table className={tableClass}>
            <thead className={tableHeadClass}>
              <tr>
                <th className={tableCellClass}>User</th>
                <th className={tableCellClass}>Email</th>
                <th className={tableCellClass}>Role</th>
                <th className={tableCellClass}>Joined</th>
                <th className={tableCellClass}>Change Role</th>
              </tr>
            </thead>
            <tbody>
              {visibleUsers.map((user) => {
                const userId = user._id || user.id || user.email
                const isSelf =
                  Boolean(currentUserId) && userId === currentUserId

                return (
                  <tr
                    key={userId}
                    className="border-b border-border/60 last:border-0"
                  >
                    <td className={tableCellClass}>
                      <div className="flex items-center gap-3">
                        <UserAvatar name={user.name} image={user.image} />
                        <span className="font-medium text-foreground">
                          {user.name}
                          {isSelf && (
                            <span className="ml-2 rounded-full bg-[#2563EB]/15 px-2 py-0.5 text-xs font-semibold text-[#2563EB] dark:text-[#93C5FD]">
                              you
                            </span>
                          )}
                        </span>
                      </div>
                    </td>
                    <td className={tableCellClass}>
                      <p>{user.email}</p>
                      {user.phone && (
                        <p className="text-xs text-muted-foreground">
                          {user.phone}
                        </p>
                      )}
                    </td>
                    <td className={tableCellClass}>
                      <RoleBadge role={user.role} />
                    </td>
                    <td className={tableCellClass}>
                      {formatDate(user.createdAt)}
                    </td>
                    <td className={tableCellClass}>
                      <div className="flex items-center gap-2">
                        <select
                          value={user.role || "customer"}
                          onChange={(event) =>
                            handleRoleSelect(user, event.target.value)
                          }
                          disabled={isSelf || updatingId === userId}
                          title={
                            isSelf
                              ? "You cannot change your own role."
                              : undefined
                          }
                          aria-label={`Change role for ${user.name}`}
                          className="h-9 rounded-lg border border-input bg-background px-2.5 text-sm text-foreground outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/25 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {roleOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        {updatingId === userId && (
                          <Loader2
                            aria-hidden="true"
                            className="size-4 animate-spin text-muted-foreground"
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      <AdminConfirmDialog
        open={pendingChange !== null}
        title="Change user role?"
        description={
          pendingChange
            ? `${pendingChange.user.name} (${pendingChange.user.email}) will change from ${pendingChange.user.role || "customer"} to ${pendingChange.role}. Their dashboard access will change right away.`
            : ""
        }
        confirmLabel="Yes, change role"
        busyLabel="Changing..."
        isBusy={updatingId !== null}
        onCancel={() => setPendingChange(null)}
        onConfirm={confirmRoleChange}
      />
    </div>
  )
}
