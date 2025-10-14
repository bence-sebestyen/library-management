import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import BookPage from "./pages/BookPage";
import ReaderPage from "./pages/ReaderPage";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books" element={<BookPage />} />
          <Route path="/readers" element={<ReaderPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
