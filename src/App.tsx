import { Navigate, Route, Routes } from "react-router";
import RequireAuth from "./auth/RequireAuth";
import AppLayout from "./layouts/AppLayout";
import AnalyzerPage from "./pages/AnalyzerPage";
import InsightsPage from "./pages/InsightsPage";
import OverviewPage from "./pages/OverviewPage";
import PipelinePage from "./pages/PipelinePage";
import SignInPage from "./pages/SignInPage";

export default function App() {
  return (
    <Routes>
      <Route path="signin" element={<SignInPage />} />

      {/* Everything below needs a signed-in user: RequireAuth wraps AppLayout, which wraps the pages. */}
      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="insights" element={<InsightsPage />} />
          <Route path="pipeline" element={<PipelinePage />} />
          <Route path="analyzer" element={<AnalyzerPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}
