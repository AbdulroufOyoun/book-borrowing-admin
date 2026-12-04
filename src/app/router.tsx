import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AuthLayout } from '../components/layout/AuthLayout'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { RequireAuth } from '../features/auth/RequireAuth'
import { RootRedirect } from '../features/auth/RootRedirect'
import { DashboardPage } from '../pages/DashboardPage'
import { LoginPage } from '../pages/LoginPage'
import { DashboardBooksPage } from '../pages/dashboard/DashboardBooksPage'
import { DashboardCategoriesPage } from '../pages/dashboard/DashboardCategoriesPage'
import { DashboardBookNewPage } from '../pages/dashboard/DashboardBookNewPage'
import { DashboardOrderDetailPage } from '../pages/dashboard/DashboardOrderDetailPage'
import { DashboardOrdersPage } from '../pages/dashboard/DashboardOrdersPage'
import { DashboardReportsPage } from '../pages/dashboard/DashboardReportsPage'

export const router = createBrowserRouter([
  { path: '/', element: <RootRedirect /> },
  {
    element: <AuthLayout />,
    children: [{ path: '/login', element: <LoginPage /> }],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/dashboard/books', element: <DashboardBooksPage /> },
          { path: '/dashboard/books/new', element: <DashboardBookNewPage /> },
          { path: '/dashboard/categories', element: <DashboardCategoriesPage /> },
          { path: '/dashboard/orders', element: <DashboardOrdersPage /> },
          { path: '/dashboard/orders/:orderNumber', element: <DashboardOrderDetailPage /> },
          { path: '/dashboard/reports', element: <DashboardReportsPage /> },
          { path: '/dashboard/loans', element: <Navigate to="/dashboard/orders" replace /> },
          { path: '/dashboard/members', element: <Navigate to="/dashboard" replace /> },
          { path: '/dashboard/settings', element: <Navigate to="/dashboard" replace /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])