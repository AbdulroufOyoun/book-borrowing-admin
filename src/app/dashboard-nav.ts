import type { LucideIcon } from 'lucide-react'
import {
  BarChart3,
  BookMarked,
  LayoutDashboard,
  Library,
  Tags,
} from 'lucide-react'

export type DashboardNavItem = {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

export const dashboardNavItems: DashboardNavItem[] = [
  { to: '/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, end: true },
  { to: '/dashboard/books', label: 'الكتب', icon: Library },
  { to: '/dashboard/categories', label: 'التصنيفات', icon: Tags },
  { to: '/dashboard/orders', label: 'الطلبيات', icon: BookMarked },
  { to: '/dashboard/reports', label: 'التقارير', icon: BarChart3 },
]

export const dashboardPageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'لوحة التحكم', subtitle: 'إحصائيات ونشاط المكتبة' },
  '/dashboard/books': { title: 'الكتب', subtitle: 'إضافة وإدارة مخزون الكتب' },
  '/dashboard/books/new': { title: 'إضافة كتاب', subtitle: 'الكتب ← إضافة كتاب جديد' },
  '/dashboard/categories': { title: 'التصنيفات', subtitle: 'تنظيم الكتب حسب التصنيف' },
  '/dashboard/orders': { title: 'الطلبيات', subtitle: 'متابعة طلبات الاستعارة وتغيير حالتها' },
  '/dashboard/reports': { title: 'التقارير', subtitle: 'إحصائيات الاستعارة والطلبات لفترة محددة' },
}

export function resolveDashboardMeta(pathname: string) {
  if (pathname.startsWith('/dashboard/orders/')) {
    const n = pathname.split('/').pop()
    return { title: `طلب #${n}`, subtitle: 'التفاصيل ← الطلبيات' }
  }
  return (
    dashboardPageTitles[pathname] ?? {
      title: 'لوحة التحكم',
      subtitle: 'نظام المكتبة',
    }
  )
}