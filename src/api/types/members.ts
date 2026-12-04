export type MemberStatus = 'active' | 'suspended' | 'inactive'

export type Member = {
  id: string
  name: string
  email: string
  memberId: string
  joinedAt: string
  activeLoans: number
  status: MemberStatus
}