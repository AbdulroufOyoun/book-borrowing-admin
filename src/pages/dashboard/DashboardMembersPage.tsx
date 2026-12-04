import { mockMembers } from '../../api/mocks/members.data'
import type { MemberStatus } from '../../api/types/members'
import { cn, formatDate } from '../../lib/utils'

const statusStyle: Record<MemberStatus, string> = {
  active: 'bg-success/10 text-success',
  suspended: 'bg-danger/10 text-danger',
  inactive: 'bg-surface-muted text-text-muted',
}

export function DashboardMembersPage() {
  return (
    <div className="overflow-hidden rounded-app-xl border border-border bg-surface shadow-app-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-surface-muted text-xs uppercase tracking-wide text-text-muted">
            <tr>
              <th className="px-5 py-3 font-semibold">Member</th>
              <th className="px-5 py-3 font-semibold">ID</th>
              <th className="px-5 py-3 font-semibold">Joined</th>
              <th className="px-5 py-3 font-semibold">Active loans</th>
              <th className="px-5 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockMembers.map((member) => (
              <tr key={member.id} className="border-t border-border">
                <td className="px-5 py-3">
                  <p className="font-medium text-text">{member.name}</p>
                  <p className="text-xs text-text-muted">{member.email}</p>
                </td>
                <td className="px-5 py-3 text-text-muted">{member.memberId}</td>
                <td className="px-5 py-3 text-text-muted">{formatDate(member.joinedAt)}</td>
                <td className="px-5 py-3 text-text">{member.activeLoans}</td>
                <td className="px-5 py-3">
                  <span
                    className={cn(
                      'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize',
                      statusStyle[member.status],
                    )}
                  >
                    {member.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}