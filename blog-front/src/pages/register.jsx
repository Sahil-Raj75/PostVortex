// pages/Register.jsx (complete)
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [username,setUsername] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await api.post("/auth/register", { username, email, password });
      console.log("Register success:", res.data);
      console.log("This is 0x: ", res)
      alert("resister success ")
      localStorage.setItem("token", res.data.token);
      // optional: fetch /auth/me to set user
      // nav("/posts");
    } catch (error) {
      console.error("Register error full:", error);
      console.error("server body:", error.response?.data);
      setErr(error.response?.data?.message || "Register failed");
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Register</h2>
      {err && <div style={{color:"red"}}>{err}</div>}
      <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Register</button>
    </form>
  );
}
