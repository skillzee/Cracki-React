import React, { useEffect } from 'react'
import { Link, useNavigate } from "react-router-dom";
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { useAuth } from "../utils/authContext.jsx";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [loading, setloading] = useState(false);
  const { isAuthenticated, setIsAuthenticated } = useAuth();
  const navigate = useNavigate();

  const api = "http://localhost:3000/users/login";

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/home");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    setloading(true);
    e.preventDefault();
    try {
      const res = await axios.post(api, { email, password }, { withCredentials: true });
      toast.success("Login successful!");
      setIsAuthenticated(true);
      setloading(false);
      navigate("/home");
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      toast.error(message);
      setloading(false);
    }
  };

  return (
    <>
    <div className="flex justify-center items-center">
        <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-2xl">
          <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setpassword(e.target.value)}
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
              disabled={loading}
            >
              Login
            </button>
          </form>
          <p className="text-center text-gray-500 mt-4">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-500 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </>
  )
}

export default Login