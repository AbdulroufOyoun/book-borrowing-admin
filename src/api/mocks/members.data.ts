import type { Member } from '../types/members'

export const mockMembers: Member[] = [
  {
    id: 'mem-1',
    name: 'Alex Morgan',
    email: 'alex@library.edu',
    memberId: 'LIB-20481',
    joinedAt: '2024-09-12',
    activeLoans: 1,
    status: 'active',
  },
  {
    id: 'mem-2',
    name: 'Sam Rivera',
    email: 'sam.r@campus.edu',
    memberId: 'LIB-19802',
    joinedAt: '2023-11-03',
    activeLoans: 0,
    status: 'active',
  },
  {
    id: 'mem-3',
    name: 'Jordan Lee',
    email: 'jordan.lee@campus.edu',
    memberId: 'LIB-20110',
    joinedAt: '2025-01-20',
    activeLoans: 1,
    status: 'active',
  },
  {
    id: 'mem-4',
    name: 'Morgan Ellis',
    email: 'morgan.e@campus.edu',
    memberId: 'LIB-19201',
    joinedAt: '2022-05-08',
    activeLoans: 0,
    status: 'suspended',
  },
  {
    id: 'mem-5',
    name: 'Casey Nguyen',
    email: 'casey.n@campus.edu',
    memberId: 'LIB-19555',
    joinedAt: '2024-02-14',
    activeLoans: 2,
    status: 'active',
  },
]