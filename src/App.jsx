import { Routes, Route } from "react-router-dom";
import Onboarding from "./pages/Onboarding";
import ConnectWallet from "./pages/ConnectWallet";
import ConnectAccount from "./pages/ConnectAccount";
import StudentSignUp from "./pages/StudentSignUp";
import TutorSignUp from "./pages/TutorSignUp";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Onboarding />} />
      <Route path="student-signup" element={<StudentSignUp />} />
      <Route path="tutor-signup" element={<TutorSignUp />} />
      <Route path="/connect-account" element={<ConnectAccount />} />
      <Route path="/connect-wallet" element={<ConnectWallet />} />
    </Routes>
  );
}