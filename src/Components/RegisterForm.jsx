import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase.js"; 
// import { useAuth } from "../AuthContext.jsx";

function RegisterForm() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);


  const handleRegistration = async (e) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      console.log("Registered:", userCred.user);
      const user = userCred.user;
       await fetch(`https://swapify-796c6-default-rtdb.europe-west1.firebasedatabase.app/users/${user.uid}.json`,
        {
         method: "PUT",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
         displayName: displayName,
         email: user.email,
         createdAt: Date.now(),
        })
      })

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="registerFormContainer registerForm" onSubmit={handleRegistration}>
      <h2>Registration:</h2>
      <label>Name</label>
      <input
        type="text"
        placeholder="Display Name"
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
        required
      />

      <label>Email address</label>
      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label>Password</label>
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <label>Confirm Password</label>
      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
      />

      <button className="signUpButton" type="submit">Register</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default RegisterForm;
