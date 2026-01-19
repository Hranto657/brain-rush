import { useAuth } from "../auth/ui/useAuth";

export function DebugAuthPanel() {
  const { user, status, isAuthenticated, isLoading, login, refresh, logout } =
    useAuth();

  return (
    <div
      style={{
        position: "fixed",
        bottom: 12,
        right: 12,
        padding: 12,
        border: "1px solid #ccc",
        background: "#fff",
        zIndex: 9999,
      }}
    >
      <div>
        <b>Auth</b>
      </div>
      <div>status: {status}</div>
      <div>isLoading: {String(isLoading)}</div>
      <div>isAuthenticated: {String(isAuthenticated)}</div>
      <div>user: {user ? JSON.stringify(user) : "null"}</div>

      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button onClick={() => login()}>login()</button>
        <button onClick={() => refresh()}>refresh()</button>
        <button onClick={() => logout()}>logout()</button>
      </div>
    </div>
  );
}
