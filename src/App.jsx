import React, { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import NotFound from "./components/reusableComponents/NotFound";
import Login from "./components/Pages/auth/Login";
import ProtectedRoute from "./components/Pages/auth/ProtectedRoute";
import "./App.css";
import {
  HocCompliance,
  HocDashboard,
  HocEvents,
  HocInvoice,
  HocLeads,
  HocMerchant,
  HocNoAccess,
  HocNote,
  HocPricing,
  HocProcessors,
  HocSettlements,
  HocTask,
  HocTeam,
  HocTxnTracking,
  Testing,
} from "./Lazy";

function App() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center w-screen h-screen text-2xl">
          Loading...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/noAccess" element={<HocNoAccess />} />
        <Route path="/testing" element={<Testing />} />
        <Route path="/compliance/:token" element={<Testing />} />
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
        <Route
          path="/task"
          element={<ProtectedRoute children={<HocTask />} />}
        />
        <Route
          path="/note"
          element={<ProtectedRoute children={<HocNote />} />}
        />
        <Route
          path="/team"
          element={<ProtectedRoute children={<HocTeam />} />}
        />
        <Route
          path="/event-leads"
          element={<ProtectedRoute children={<HocEvents />} />}
        />
        <Route
          path="/event-leads/:id"
          element={<ProtectedRoute children={<HocLeads />} />}
        />
        <Route
          path="/invoice"
          element={<ProtectedRoute children={<HocInvoice />} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;
