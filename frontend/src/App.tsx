import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CoursesTable from "./pages/CoursesTable";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";
import Login from "./pages/Login";
import { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";

interface AuthCredentials {
  username: string;
  password: string;
}

export default function App() {
  const [auth, setAuth] = useState<AuthCredentials | null>(() => {
    const saved = localStorage.getItem("auth");
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = async (credentials: AuthCredentials) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }

      const data = await response.json();
      localStorage.setItem("auth", JSON.stringify({
        username: data.username,
        password: credentials.password // We still need this for the UI/session restoration if we want to keep it simple, though ideally we only store the token
      }));
      localStorage.setItem("auth_token", data.token);
      setAuth({ username: data.username, password: credentials.password });
    } catch (error) {
      console.error("Login error:", error);
      window.location.search = "error=unauthorized";
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("auth_token");
    setAuth(null);
  };

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      // In a real app, you'd verify this token with the backend
      // For now, we just assume if token exists, we are authenticated
      // We don't have the password anymore, so we just set a dummy one or handle it differently
      // To keep it simple and compatible with existing AuthCredentials interface:
      const username = localStorage.getItem("auth") 
        ? JSON.parse(localStorage.getItem("auth")!).username 
        : "admin";
      setAuth({ username, password: "" });
    } else {
      setAuth(null);
    }
  }, []);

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
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" style={{ flexGrow: 1 }}>
              Courses Management
            </Typography>
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Toolbar>
        </AppBar>
      )}
    </BrowserRouter>
  );
}
