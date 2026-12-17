import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import ClerkAuthProvider from "@/components/auth/ClerkAuthProvider";
import HomePage from "@/pages/Home";
import AdminPage from "@/pages/Admin";
import AuthPage from "@/pages/AuthPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/*" element={
          <ClerkAuthProvider>
            <Routes>
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/sign-in/*" element={<AuthPage mode="sign-in" />} />
              <Route path="/sign-up/*" element={<AuthPage mode="sign-up" />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </ClerkAuthProvider>
        } />
      </Routes>
      <Toaster position="bottom-right" theme="dark" richColors />
    </BrowserRouter>
  );
}

export default App;
