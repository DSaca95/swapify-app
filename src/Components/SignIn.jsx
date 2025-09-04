// SignIn.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase"; // adjust path if needed

function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const user = await signInWithEmailAndPassword(auth, email, password);
      console.log(user)
      navigate("/feed");
    } catch (err) {
      setError(err.code || err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="loginContainer">
    <h2>Sign in:</h2>
    <form className="loginForm" onSubmit={handleSignIn}>
      <label>Email</label>
      <input
        type="email"
        placeholder="Email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
      />

      <label>Password</label>
      <input
        type="password"
        placeholder="Password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
      />

      <button className="loginButton" type="submit" disabled={submitting}>
        {submitting ? "Signing in..." : "Sign In"}
      </button>

      {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}
    </form>
    </div>
  );
}

export default SignIn;
