import { useState } from "react";
import supabase from "../lib/supabaseClient.js";
import "./Login.css";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const canSubmit =
    !loading &&
    email.trim() !== "" &&
    password.trim() !== "";

  async function handleLogin() {
    if (!canSubmit) return;

    try {
      setLoading(true);

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        alert(error.message);
        return;
      }

      window.location.reload();
    } catch (err) {
      alert(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister() {
    if (!canSubmit) return;

    try {
      setLoading(true);

      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });

      if (error) {
        alert(error.message);
        return;
      }

      alert(
        "Register successful!\n\nYou can now login with the same credentials!\n\n- love from dev ❤️"
      );

      setEmail("");
      setPassword("");
    } catch (err) {
      alert(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleLogin();
    }
  }

  return (
    <div className="page-div">
      <h1>Login</h1>

      <input
        className="input"
        type="email"
        placeholder="Email"
        value={email}
        disabled={loading}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <input
        className="input"
        type="password"
        placeholder="Password"
        value={password}
        disabled={loading}
        onChange={(e) => setPassword(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <div className="buttons-div">
        <button
          className="submit-button"
          onClick={handleLogin}
          disabled={!canSubmit}
        >
          {loading ? "Loading..." : "Login"}
        </button>

        <button
          className="submit-button"
          onClick={handleRegister}
          disabled={!canSubmit}
        >
          {loading ? "Loading..." : "Register"}
        </button>
      </div>
    </div>
  );
}