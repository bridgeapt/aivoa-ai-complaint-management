import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Complaints from "./pages/Complaints";
import Upload from "./pages/Upload";
import Copilot from "./pages/Copilot";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/complaints" element={<Complaints />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/copilot" element={<Copilot />} />
    </Routes>
  );
}

export default App;