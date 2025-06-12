import "./App.css";
import { HocDashboard } from "./components/reusableComponents/exportingHOCs/ExportingHoc";
import { Route, Routes } from "react-router-dom";
import NotFound from "./components/reusableComponents/NotFound";
function App() {


  return (
    <Routes>
      <Route path="/" element={<HocDashboard/>}/>
      <Route path="/merchants" element={<HocDashboard/>}/>
      <Route path="/dashboard" element={<HocDashboard/>}/>
      <Route path="*" element={<NotFound/>}/>

    </Routes>
  );
}

export default App;
