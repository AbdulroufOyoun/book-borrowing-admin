import { useAuth } from '../../features/auth/AuthContext'
import { Button } from '../../components/ui/Button'
import { TextField } from '../../components/ui/TextField'

export function DashboardSettingsPage() {
  const { user } = useAuth()

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-app-xl border border-border bg-surface p-6 shadow-app-sm">
        <h3 className="text-lg font-semibold text-text">Staff profile</h3>
        <p className="mt-1 text-sm text-text-muted">Your library account</p>
        <form className="mt-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <TextField label="Full name" name="name" defaultValue={user?.name} readOnly />
          <TextField label="Email" name="email" type="email" defaultValue={user?.email} readOnly />
          <TextField label="Staff ID" name="memberId" defaultValue={user?.memberId} readOnly />
          <Button type="button" variant="secondary" disabled>
            Save changes
          </Button>
        </form>
      </section>

      <section className="rounded-app-xl border border-border bg-surface p-6 shadow-app-sm">
        <h3 className="text-lg font-semibold text-text">Notifications</h3>
        <p className="mt-1 text-sm text-text-muted">Alerts for overdue and reservations</p>
        <ul className="mt-5 space-y-3 text-sm text-text">
          <li className="flex items-center justify-between rounded-app-lg border border-border px-4 py-3">
            <span>Email on overdue loans</span>
            <span className="font-medium text-primary">On</span>
          </li>
          <li className="flex items-center justify-between rounded-app-lg border border-border px-4 py-3">
            <span>New reservation requests</span>
            <span className="font-medium text-primary">On</span>
          </li>
          <li className="flex items-center justify-between rounded-app-lg border border-border px-4 py-3">
            <span>Weekly circulation report</span>
            <span className="text-text-muted">Off</span>
          </li>
        </ul>
      </section>
    </div>
  )
}