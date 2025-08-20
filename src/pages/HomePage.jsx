import Login from "../components/Login";

export default function HomePage() {
  return (
    <div className="min-h-screen grid grid-cols-2">
      {/* Left Side */}
      <div className="flex flex-col justify-center items-center bg-gray-100">
        <h1 className="text-5xl font-bold mb-4">Cracki 🐾</h1>
        <p className="text-lg text-gray-600">
          Connect with dog lovers. Share your best moments.
        </p>
      </div>

      {/* Right Side - Login */}
      <Login/>
    </div>
  );
}
