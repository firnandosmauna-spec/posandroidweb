import { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Toaster } from "@/components/ui/sonner";
import Home from "./components/home";
import AdminLogin from "./pages/AdminLogin";
import AdminLayout from "./pages/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import InventoryManager from "./pages/InventoryManager";
import SalesHistory from "./pages/SalesHistory";
import UserManagement from "./pages/UserManagement";
import Reports from "./pages/Reports";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1a1d24]">
        <div className="text-white font-syne text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#1a1d24]"><div className="text-white font-syne text-xl">Loading...</div></div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="inventory" element={<InventoryManager />} />
            <Route path="sales" element={<SalesHistory />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Routes>
        <Toaster position="top-right" />
      </Suspense>
    </AuthProvider>
  );
}

export default App;
