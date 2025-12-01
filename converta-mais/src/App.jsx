import { Routes, Route, useLocation, Outlet } from "react-router-dom";
import HeaderDashboard from "./components/dashboard/header/HeaderDashboard";
import DashboardSidebar from "./components/dashboard/sidebar/DashboardSidebar";
import PageHome from "./pages/PageHome";
import PageLeads from "./pages/PageLeads";
import PageCampaign from "./pages/PageCampaign";
import PageReport from "./pages/PageReport";
import PageLogin from "./pages/PageLogin";
import PrivateRoute from './components/auth/PrivateRoute';

const DashboardLayout = () => {
  const location = useLocation();
  let pageTitle = "";

  switch (location.pathname) {
    case "/dashboard":
      pageTitle = "Home";
      break;
    case "/dashboard/leads":
      pageTitle = "Leads";
      break;
    case "/dashboard/campanhas":
      pageTitle = "Campanhas";
      break;
    case "/dashboard/relatorios":
      pageTitle = "Relatórios";
      break;
    default:
      pageTitle = "Dashboard";
  }
  
  return (
    <>
      <DashboardSidebar actualPage={pageTitle} />
      <main>
        <HeaderDashboard actualPage={pageTitle} />
        <Outlet />
      </main>
    </>
  );
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<PageLogin />} />
      <Route element={<PrivateRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<PageHome />} />
          <Route path="leads" element={<PageLeads />} />
          <Route path="campanhas" element={<PageCampaign />} />
          <Route path="relatorios" element={<PageReport />} />
        </Route>
      </Route>
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
}

export default App;
