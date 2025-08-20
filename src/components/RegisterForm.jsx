import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";


const RegisterForm = () => {
  const [preview, setPreview] = useState(null);
  const [loading, setloading] = useState(false)
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    avatar: null,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, avatar: file });
    setPreview(URL.createObjectURL(file));
  };

  const api = "http://localhost:3000/users/new";

  const handleSubmit = async (e) => {
    setloading(true)
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("username", form.username);
      formData.append("password", form.password);
      if (form.avatar) {
        formData.append("avatar", form.avatar);
      }

      const response = await axios.post(api, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(response.data);
      toast.success(response.data.message)
      setloading(false)
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong");
      setloading(false)
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={form.username}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="block w-full border p-2 rounded"
      />
      {preview && (
        <img
          src={preview}
          alt="avatar preview"
          className="w-24 h-24 mx-auto rounded-full object-cover"
        />
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
      >
        Register
      </button>

      <p className="text-center text-gray-500 mt-4">
        Already have an account?{" "}
        <Link to="/" className="text-blue-500 hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
};

export default RegisterForm;
