import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import BookPage from "./pages/BookPage";
import ReaderPage from "./pages/ReaderPage";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {
  const location = useLocation();
  const hideNavBar = location.pathname === "/login";

  return (
    <>
      {!hideNavBar && <NavBar />}
      <div className="">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/books" element={<BookPage />} />
          <Route path="/readers" element={<ReaderPage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
