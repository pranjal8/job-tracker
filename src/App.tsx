import "./App.css";
import { Navigate, Route, Routes } from "react-router";
import AppLayout from "./layouts/AppLayout";
import OverviewPage from "./pages/OverviewPage";
import PipelinePage from "./pages/PipelinePage";
import InsightsPage from "./pages/InsightsPage";
import AnalyzerPage from "./pages/AnalyzerPage";

const App = () => {
  console.log("5 App");
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<OverviewPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="pipeline" element={<PipelinePage />} />
        <Route path="analyzer" element={<AnalyzerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export default App;
