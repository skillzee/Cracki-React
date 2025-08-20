import React from "react";
import RegisterForm from "./RegisterForm";

const RegisterPage = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left Section */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-500 to-purple-600 items-center justify-center p-10 text-white">
        <div className="max-w-md">
          <h1 className="text-4xl font-bold mb-4">Join Cracki 🐾</h1>
          <p className="text-lg text-gray-100">
            Connect with dog lovers worldwide, share your stories, and explore
            a fun community built just for you and your furry friends.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-6">
        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">Create Account</h2>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
