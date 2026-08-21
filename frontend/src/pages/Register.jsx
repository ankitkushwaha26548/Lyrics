import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import { registerUser } from "../api/api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const submit = async () => {
    setError("");
    setSuccess("");
  
    if (!username || !email || !password) {
      setError("All fields are required");
      return;
    }
  
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
  
    try {
      await registerUser({
        username,
        email,
        password,
      });
  
      setSuccess("Registered successfully! You can now login.");
      setUsername("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };


  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white p-6 rounded-md border w-full max-w-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            Register
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 px-3 py-2 rounded mb-3 text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-100 text-green-700 px-3 py-2 rounded mb-3 text-sm">
              {success}
            </div>
          )}

          <input
            type="text"
            placeholder="Username"
            className="border rounded-md px-3 py-2 w-full mb-3"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />


          <input
            type="email"
            placeholder="Email"
            className="border rounded-md px-3 py-2 w-full mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="border rounded-md px-3 py-2 w-full mb-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="border rounded-md px-3 py-2 w-full mb-4"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            onClick={submit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md mb-3"
          >
            Register
          </button>

          <p className="text-gray-600 text-sm text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 hover:underline"
            >
              Login here
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
