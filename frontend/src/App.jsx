import React from "react";
import { Routes, Route, Navigate, Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { clearAuth, getRole, getToken } from "./services/api";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyApplications from "./pages/MyApplications";
import NewApplication from "./pages/NewApplication";
import Admin from "./pages/Admin";

function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = getToken();
  const role = getRole();

  const isActive = (path) => (location.pathname === path ? "navLink active" : "navLink");

  const logout = () => {
    clearAuth();
    navigate("/login");
  };

  return (
    <div className="appShell">
      <header className="shellHeader">
        <Link to="/" className="brand">
          <span className="brandMark">УП</span>
          <span className="brandText">
            <strong>Учебный портал</strong>
            <small>заявки и статусы</small>
          </span>
        </Link>

        <div className="navActions">
          <nav className="navLinks">
            <Link className={isActive("/")} to="/">Главная</Link>
            {role === "user" && (
              <>
                <Link className={isActive("/applications")} to="/applications">Мои заявки</Link>
                <Link className={isActive("/new-application")} to="/new-application">Новая заявка</Link>
              </>
            )}
            {role === "admin" && <Link className={isActive("/admin")} to="/admin">Админ</Link>}
          </nav>

          <div className="navButtons">
            {!token && (
              <>
                <Link className="btn ghost small" to="/login">Вход</Link>
                <Link className="btn primary small" to="/register">Регистрация</Link>
              </>
            )}
            {token && (
              <button type="button" className="btn small" onClick={logout}>
                Выйти
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="shellMain">
        <Outlet />
      </main>

      <footer className="shellFooter">
        <span>Локальный запуск без внешних структур.</span>
        <span className="muted">API: http://localhost:5001/api</span>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/applications"
          element={
            <ProtectedRoute role="user">
              <MyApplications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/new-application"
          element={
            <ProtectedRoute role="user">
              <NewApplication />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <Admin />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
