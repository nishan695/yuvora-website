
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { PageShell } from './components/layout/PageShell';
import { AdminLayout } from './components/admin/AdminLayout';
import { WhatsAppButton } from './components/ui/WhatsAppButton';

import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProductsPage } from './pages/ProductsPage';
import { CompanyPage } from './pages/CompanyPage';
import { ContactPage } from './pages/ContactPage';

import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminNotFoundPage } from './pages/admin/AdminNotFoundPage';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminSectionPage } from './pages/admin/AdminSectionPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          {/* Public Website */}
          <Route
            element={
              <PageShell>
                <>
                  <Outlet />
                  <WhatsAppButton />
                </>
              </PageShell>
            }
          >
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/company" element={<CompanyPage />} />
            <Route path="/about" element={<CompanyPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Admin Dashboard */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverviewPage />} />

            <Route
              path="website"
              element={<AdminSectionPage section="website" />}
            />

            <Route
              path="services"
              element={<AdminSectionPage section="services" />}
            />

            <Route
              path="projects"
              element={<AdminSectionPage section="projects" />}
            />

            <Route path="team" element={<AdminSectionPage section="team" />} />

            <Route path="blog" element={<AdminSectionPage section="blog" />} />

            <Route
              path="inquiries"
              element={<AdminSectionPage section="inquiries" />}
            />

            <Route
              path="testimonials"
              element={<AdminSectionPage section="testimonials" />}
            />

            <Route
              path="settings"
              element={<AdminSectionPage section="settings" />}
            />

            <Route path="*" element={<AdminNotFoundPage />} />
          </Route>

          {/* 404 Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
