import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { loginUser } from "../api/api";
import { setAuth } from "../utils/auth";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    setError("");
    try {
      const res = await loginUser({ email, password });

      // token
      localStorage.setItem("token", res.data.token);

      // session auth
      setAuth({
        userId: res.data.userId,
        username: res.data.username
      });

      navigate("/lyrics");
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white p-6 rounded-md border w-full max-w-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            Login
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 px-3 py-2 rounded mb-3 text-sm">
              {error}
            </div>
          )}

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
            className="border rounded-md px-3 py-2 w-full mb-4"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={submit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md mb-3 hover:cursor-pointer"
          >
            Login
          </button>

          <p className="text-gray-600 text-sm text-center">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600 hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
