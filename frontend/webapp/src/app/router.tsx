import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { RequireAuth } from "../auth/ui/RequireAuth";
import { DifficultyScreen } from "../pages/DifficultyScreen/DifficultyScreen";
import { GameScreen } from "../pages/GameScreen/GameScreen";
import { ResultScreen } from "../pages/ResultScreen/ResultScreen";
import { StartScreen } from "../pages/StartScreen/StartScreen";

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<StartScreen />} />

      <Route element={<RequireAuth />}>
        <Route path="/difficulty" element={<DifficultyScreen />} />
        <Route path="/game" element={<GameScreen />} />
        <Route path="/result" element={<ResultScreen />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);
