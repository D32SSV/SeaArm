import "./App.css";
import {
  HocDashboard,
  HocMerchant,
} from "./components/reusableComponents/exportingHOCs/ExportingHoc";
import { Route, Routes } from "react-router-dom";
import NotFound from "./components/reusableComponents/NotFound";
import Login from "./components/reusableComponents/auth/Login";
import ProtectedRoute from "./components/reusableComponents/auth/ProtectedRoute";
import { useSelector } from "react-redux";
function App() {
  
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/merchants"
        element={<ProtectedRoute children={<HocMerchant />} />}
      />
      <Route path="/dashboard" element={<HocDashboard />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
