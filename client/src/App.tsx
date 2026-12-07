import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Workspace from "./pages/Workspace";
import ProblemsPage from "./pages/ProblemsPage";
import DocsPage from "./pages/DocsPage";
import AIAssistantPage from "./pages/AIAssistantPage";
import CommunityPage from "./pages/CommunityPage";
import CustomCursor from "./components/CustomCursor";
import AuthPage from "./pages/AuthPage";

function App() {
  return (
    <Router>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage isLogin={true} />} />
        <Route path="/signup" element={<AuthPage isLogin={false} />} />
        <Route path="/workspace" element={<Workspace />} />
        <Route path="/problems" element={<ProblemsPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/ai" element={<AIAssistantPage />} />
        <Route path="/community" element={<CommunityPage />} />
      </Routes>
    </Router>
  );
}

export default App;