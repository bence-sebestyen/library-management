import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import EntityPage from "./pages/EntityPage";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";
import bookApi from "./api/bookApi";
import readerApi from "./api/readerApi";
import loanApi from "./api/loanApi";
import "./App.css";
import { Toaster } from "react-hot-toast";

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
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              {" "}
              <HomePage />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/books"
          element={
            <ProtectedRoute>
              {" "}
              <EntityPage
                type={"Book"}
                api={bookApi}
                columns={["ISBN", "Title", "Author", "Genre"]}
                id={"isbn"}
              />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/readers"
          element={
            <ProtectedRoute>
              {" "}
              <EntityPage
                type={"Reader"}
                api={readerApi}
                columns={[
                  "Library Card Number",
                  "Name",
                  "E-mail",
                  "Created",
                  "Updated",
                ]}
                id={"libraryCardNumber"}
              />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/loans"
          element={
            <ProtectedRoute>
              {" "}
              <EntityPage
                type={"Loan"}
                api={loanApi}
                columns={["ID", "Reader", "Book", "Borrowed", "Due"]}
                id={"id"}
              />{" "}
            </ProtectedRoute>
          }
        />
      </Routes>
      <Toaster
        position="top-center"
        toastOptions={{
          success: {
            style: {
              background: "green",
              color: "white",
            },
          },
          error: {
            style: {
              background: "red",
              color: "white",
            },
          },
        }}
      />
    </>
  );
}

export default App;
