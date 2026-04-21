import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";

// Inner router component (needs access to auth context)
function AppRouter() {
  const { currentUser } = useAuth();
  const [page, setPage] = useState(currentUser ? "dashboard" : "home");

  const navigate = (target) => setPage(target);

  if (page === "home") return <LandingPage onNavigate={navigate} />;
  if (page === "login") return <LoginPage onNavigate={navigate} />;
  if (page === "dashboard") return <DashboardPage onNavigate={navigate} />;

  return <LandingPage onNavigate={navigate} />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
