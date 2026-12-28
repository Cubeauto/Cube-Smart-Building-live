import { Routes, Route } from "react-router-dom";
import ClerkAuthProvider from "../components/auth/ClerkAuthProvider";
import AdminPage from "./Admin";
import AuthPage from "./AuthPage";

export default function StaffPages() {
  return (
    <ClerkAuthProvider>
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/sign-in/*" element={<AuthPage mode="sign-in" />} />
        <Route path="/sign-up/*" element={<AuthPage mode="sign-up" />} />
      </Routes>
    </ClerkAuthProvider>
  );
}
