import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useState, useEffect, createContext, useContext } from "react";
import api from "./api";
import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/profile";
import Posts from "./pages/post";
import PostView from "./pages/postview";
import CreatePost from "./pages/createpost";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p>Loading...</p>;
  return user ? children : <Navigate to="/login" replace />;
}

function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav style={{ padding: "10px", background: "#222", color: "#fff" }}>
      <Link to="/" style={{ color: "#fff", marginRight: "10px" }}>Home</Link>
      {/* <Link to="/posts" style={{ color: "#fff", marginRight: "10px" }}>Posts</Link> */}
      {user ? (
        <>
          <Link to="/create" style={{ color: "#fff", marginRight: "10px" }}>Create</Link>
          <Link to="/profile" style={{ color: "#fff", marginRight: "10px" }}>{user.username}</Link>
          <button onClick={logout}>Logout</button>
        </>
        
      ) : (
        <>
          <Link to="/login" style={{ color: "#fff", marginRight: "10px" }}>Login</Link>
          <Link to="/register" style={{ color: "#fff" }}>Register</Link>
        </>
      )}
    </nav>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return setLoading(false);
    api.get("/auth/posts")
      .then((res) => setUser(res.data))
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, logout, loading }}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Posts />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:id" element={<PostView />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/create" element={<PrivateRoute><CreatePost /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}
