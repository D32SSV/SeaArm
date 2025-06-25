import "./App.css";
import {
  HocCompliance,
  HocDashboard,
  HocInvoice,
  HocLeads,
  HocMerchant,
  HocNote,
  HocPricing,
  HocProcessors,
  HocSettlements,
  HocTask,
  HocTeam,
  HocTxnTracking,
} from "./components/reusableComponents/exportingHOCs/ExportingHoc";
import { Route, Routes } from "react-router-dom";
import NotFound from "./components/reusableComponents/NotFound";
import Login from "./components/reusableComponents/auth/Login";
import ProtectedRoute from "./components/reusableComponents/auth/ProtectedRoute";
import NoAccess from "./components/reusableComponents/NoAccess";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/noAccess" element={<NoAccess />} />
      <Route
        path="/merchants"
        element={<ProtectedRoute children={<HocMerchant />} />}
      />
      <Route
        path="/dashboard"
        element={<ProtectedRoute children={<HocDashboard />} />}
      />
      <Route
        path="/processors"
        element={<ProtectedRoute children={<HocProcessors />} />}
      />
      <Route
        path="/txn-tracking"
        element={<ProtectedRoute children={<HocTxnTracking />} />}
      />
      <Route
        path="/pricing"
        element={<ProtectedRoute children={<HocPricing />} />}
      />
      <Route
        path="/settlements"
        element={<ProtectedRoute children={<HocSettlements />} />}
      />
      <Route
        path="/compliance"
        element={<ProtectedRoute children={<HocCompliance />} />}
      />
      <Route path="/task" element={<ProtectedRoute children={<HocTask />} />} />
      <Route path="/note" element={<ProtectedRoute children={<HocNote />} />} />
      <Route path="/team" element={<ProtectedRoute children={<HocTeam />} />} />
      <Route
        path="/event-leads"
        element={<ProtectedRoute children={<HocLeads />} />}
      />

      <Route
        path="/invoice"
        element={<ProtectedRoute children={<HocInvoice />} />}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
