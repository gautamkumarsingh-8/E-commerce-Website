import React, { useState } from "react";

const Login = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Login status
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Login Handle
  const handleLogin = (e) => {
    e.preventDefault();

    // Simple validation (आप API से भी कर सकते हो)
    if (email === "test@gmail.com" && password === "123456") {
      setIsLoggedIn(true);
      alert("Login Successful 🎉");
    } else {
      alert("Invalid Email or Password ❌");
    }
  };

  // Logout Handle
  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      {!isLoggedIn ? (
        <form
          onSubmit={handleLogin}
          className="bg-white p-6 rounded-xl shadow-lg w-80"
        >
          <h2 className="text-2xl font-bold text-center mb-4">Login</h2>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded-lg mb-3"
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded-lg mb-3"
            required
          />

          <button
            type="submit"
            className="bg-green-500 w-full text-white p-2 rounded-lg hover:bg-green-600 transition"
          >
            Login
          </button>
        </form>
      ) : (
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">Welcome, {email}</h2>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Login;
