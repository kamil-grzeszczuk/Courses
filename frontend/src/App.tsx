import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CoursesTable from "./pages/CoursesTable";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";
import Login from "./pages/Login";
import { useState, useEffect } from "react";

interface AuthCredentials {
  username: string;
  password: string;
}

export default function App() {
  const [auth, setAuth] = useState<AuthCredentials | null>(() => {
    const saved = localStorage.getItem("auth");
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (credentials: AuthCredentials) => {
    localStorage.setItem("auth", JSON.stringify(credentials));
    setAuth(credentials);
    // Base64 encode credentials for Basic Auth
    const encoded = btoa(`${credentials.username}:${credentials.password}`);
    localStorage.setItem("auth_token", encoded);
  };

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("auth_token");
    setAuth(null);
  };

  useEffect(() => {
    if (!auth) {
      const token = localStorage.getItem("auth_token");
      if (token) {
        // This is a bit hacky, but we try to restore session if token exists
        // In a real app, you'd verify this token with the backend
        const decoded = atob(token).split(":");
        if (decoded.length === 2) {
          setAuth({ username: decoded[0], password: decoded[1] });
        }
      }
    }
  }, [auth]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/" element={auth ? <CoursesTable /> : <Navigate to="/login" />} />
        <Route path="/courses/add" element={auth ? <AddCourse /> : <Navigate to="/login" />} />
        <Route path="/courses/edit/:id" element={auth ? <EditCourse /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      {auth && (
        <button 
          onClick={handleLogout}
          style={{ position: 'fixed', bottom: '20px', right: '20px', padding: '10px', zIndex: 1000 }}
        >
          Logout
        </button>
      )}
    </BrowserRouter>
  );
}
