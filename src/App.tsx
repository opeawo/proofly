import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import InstallerShell from '@/components/layout/InstallerShell'
import ContractorShell from '@/components/layout/ContractorShell'
import MarketingShell from '@/components/layout/MarketingShell'
import { DashboardSkeleton, InstallerHomeSkeleton, TablePageSkeleton } from '@/components/ui/PageSkeleton'

// Marketing pages
const HomePage = lazy(() => import('@/marketing/pages/HomePage'))
const PricingPage = lazy(() => import('@/marketing/pages/PricingPage'))
const ContractorProfilePage = lazy(() => import('@/marketing/pages/ContractorProfilePage'))

// Contractor pages
const DashboardPage = lazy(() => import('@/contractor/pages/DashboardPage'))
const LeadsPage = lazy(() => import('@/contractor/pages/LeadsPage'))
const OrdersPage = lazy(() => import('@/contractor/pages/OrdersPage'))
const OrderDetailPage = lazy(() => import('@/contractor/pages/OrderDetailPage'))
const SchedulePage = lazy(() => import('@/contractor/pages/SchedulePage'))
const InstallersPage = lazy(() => import('@/contractor/pages/InstallersPage'))
const PaymentsPage = lazy(() => import('@/contractor/pages/PaymentsPage'))
const DocumentsPage = lazy(() => import('@/contractor/pages/DocumentsPage'))
const SocialPage = lazy(() => import('@/contractor/pages/SocialPage'))
const PerformancePage = lazy(() => import('@/contractor/pages/PerformancePage'))
const SettingsPage = lazy(() => import('@/contractor/pages/SettingsPage'))

// Installer pages
const ActiveJobPage = lazy(() => import('@/installer/pages/ActiveJobPage'))
const JobBoardPage = lazy(() => import('@/installer/pages/JobBoardPage'))
const PhotoUploadPage = lazy(() => import('@/installer/pages/PhotoUploadPage'))
const ClockPage = lazy(() => import('@/installer/pages/ClockPage'))
const InstallerProfilePage = lazy(() => import('@/installer/pages/ProfilePage'))

// Public standalone pages
const ClientLinkPage = lazy(() => import('@/contractor/pages/ClientLinkPage'))
const ESignaturePage = lazy(() => import('@/contractor/pages/ESignaturePage'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="w-8 h-8 border-3 border-primary-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Surface 3 — Marketing Site */}
        <Route element={<MarketingShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/p/:slug" element={<ContractorProfilePage />} />
        </Route>

        {/* Surface 2 — Contractor App */}
        <Route path="/app" element={<ContractorShell />}>
          <Route index element={<Suspense fallback={<DashboardSkeleton />}><DashboardPage /></Suspense>} />
          <Route path="leads" element={<Suspense fallback={<TablePageSkeleton />}><LeadsPage /></Suspense>} />
          <Route path="orders" element={<Suspense fallback={<TablePageSkeleton />}><OrdersPage /></Suspense>} />
          <Route path="orders/:orderId" element={<OrderDetailPage />} />
          <Route path="schedule" element={<SchedulePage />} />
          <Route path="installers" element={<Suspense fallback={<TablePageSkeleton />}><InstallersPage /></Suspense>} />
          <Route path="payments" element={<Suspense fallback={<TablePageSkeleton />}><PaymentsPage /></Suspense>} />
          <Route path="documents" element={<Suspense fallback={<TablePageSkeleton />}><DocumentsPage /></Suspense>} />
          <Route path="social" element={<SocialPage />} />
          <Route path="performance" element={<PerformancePage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Surface 1 — Installer PWA */}
        <Route path="/crew" element={<InstallerShell />}>
          <Route index element={<Suspense fallback={<InstallerHomeSkeleton />}><ActiveJobPage /></Suspense>} />
          <Route path="jobs" element={<JobBoardPage />} />
          <Route path="photos" element={<PhotoUploadPage />} />
          <Route path="clock" element={<ClockPage />} />
          <Route path="profile" element={<InstallerProfilePage />} />
        </Route>

        {/* Public standalone pages */}
        <Route path="/c/:linkToken" element={<ClientLinkPage />} />
        <Route path="/sign/:signatureId" element={<ESignaturePage />} />
      </Routes>
    </Suspense>
  )
}
