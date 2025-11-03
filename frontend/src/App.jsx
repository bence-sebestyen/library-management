import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import BookPage from "./pages/BookPage";
import ReaderPage from "./pages/ReaderPage";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {
  const location = useLocation();
  const hideNavBar =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <>
      {!hideNavBar && <NavBar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/books" element={<BookPage />} />
        <Route path="/readers" element={<ReaderPage />} />
      </Routes>
    </>
  );
}

export default App;
