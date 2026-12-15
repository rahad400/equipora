"use client"

import { useCallback, useEffect, useState } from "react"
import { Loader2 } from "lucide-react"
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
import { getAdminUsers, updateUserRole } from "@/app/lib/actions/dashboard"
import { useSession } from "@/app/lib/client-auth"

const roleOptions = [
  { value: "customer", label: "Customer" },
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
]

export default function AdminUsersTable() {
  const { data: session } = useSession()
  const currentUserId = session?.user?.id

  const [users, setUsers] = useState<AdminUser[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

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

  async function handleRoleChange(user: AdminUser, role: string) {
    const userId = user._id || user.id
    if (!userId || role === user.role) return

    try {
      setUpdatingId(userId)
      await updateUserRole(userId, role)
      setUsers((current) =>
        current.map((item) =>
          (item._id || item.id) === userId ? { ...item, role } : item
        )
      )
      toast.success(`${user.name} is now a ${role}.`)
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
    <div className={tableWrapClass}>
      <table className={tableClass}>
        <thead className={tableHeadClass}>
          <tr>
            <th className={tableCellClass}>Name</th>
            <th className={tableCellClass}>Email</th>
            <th className={tableCellClass}>Role</th>
            <th className={tableCellClass}>Registration Date</th>
            <th className={tableCellClass}>Change Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            const userId = user._id || user.id || user.email
            const isSelf = Boolean(currentUserId) && userId === currentUserId

            return (
              <tr
                key={userId}
                className="border-b border-border/60 last:border-0"
              >
                <td className={`${tableCellClass} font-medium text-foreground`}>
                  {user.name}
                  {isSelf && (
                    <span className="ml-2 text-xs text-muted-foreground">
                      (you)
                    </span>
                  )}
                </td>
                <td className={tableCellClass}>{user.email}</td>
                <td className={`${tableCellClass} capitalize`}>
                  {user.role || "customer"}
                </td>
                <td className={tableCellClass}>
                  {formatDate(user.createdAt)}
                </td>
                <td className={tableCellClass}>
                  <div className="flex items-center gap-2">
                    <select
                      value={user.role || "customer"}
                      onChange={(event) =>
                        handleRoleChange(user, event.target.value)
                      }
                      disabled={isSelf || updatingId === userId}
                      aria-label={`Change role for ${user.name}`}
                      className="h-9 rounded-lg border border-input bg-background px-2.5 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-60"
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
  )
}
