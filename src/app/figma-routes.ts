/**
 * Figma: Book Borrowing App – UI/UX
 * fileKey IFJoysGM2qOCo7O3PeFSJI — Admin canvas node-id=1-5 → 1:5
 */
export const FIGMA_ADMIN_NODE_ID = '1:5'

export const FIGMA_FRAME_ROUTES = [
  { frame: 'Admin canvas', route: '/dashboard', figmaNodeId: FIGMA_ADMIN_NODE_ID },
  { frame: 'تسجيل الدخول', route: '/login', figmaNodeId: null as string | null },
  { frame: 'لوحة التحكم', route: '/dashboard', figmaNodeId: null as string | null },
  { frame: 'الكتب', route: '/dashboard/books', figmaNodeId: null as string | null },
  { frame: 'التصنيفات', route: '/dashboard/categories', figmaNodeId: null as string | null },
  { frame: 'الطلبيات', route: '/dashboard/orders', figmaNodeId: null as string | null },
  { frame: 'التقارير', route: '/dashboard/reports', figmaNodeId: null as string | null },
] as const