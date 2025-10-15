import { useState } from "react";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes
} from "react-router-dom";
import LoginPage from "./LoginPage";
import PdfPage from "./PdfPage";

export default function App() {
  const [user, setUser] = useState(null);
  console.log("User:", user);
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            !user ? <LoginPage onSuccess={setUser} /> : <Navigate to="/pdf" />
          }
        />
        <Route path="/pdf" element={user ? <PdfPage /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
