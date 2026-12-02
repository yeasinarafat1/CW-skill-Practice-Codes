import  { useState, type FormEvent } from "react";
import {  useNavigate } from "react-router";

const Register = () => {
   const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate(); // 2. Initialize the hook

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();

      if (data.success === false) {
        setError(data.message);
        return; // 3. Stop execution so it doesn't redirect on error
      }

      navigate("/login"); // 4. Navigate to login on success
    } catch (err) {
      setError("Failed to connect to the server.");
    }
  }
  

  return (
    <div className="container mx-auto flex items-center justify-center my-10">
      <form
        onSubmit={handleSubmit}
        className="bg-white text-gray-500 w-full max-w-md mx-4 md:p-6 p-4 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10"
      >
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Register Now
        </h2>

        {error && (
          <div className="mb-4 p-2.5 text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg text-center">
            {error}
          </div>
        )}

        <input
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border my-2 border-gray-500/30 outline-none focus:border-indigo-500 rounded-full py-2.5 px-4"
          type="text"
          placeholder="Enter your username"
          required
        />

        <input
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border my-2 border-gray-500/30 outline-none focus:border-indigo-500 rounded-full py-2.5 px-4"
          type="password"
          placeholder="Enter your password"
          required
        />

        <input
          id="confirm_password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full border my-2 border-gray-500/30 outline-none focus:border-indigo-500 rounded-full py-2.5 px-4"
          type="password"
          placeholder="Confirm your password"
          required
        />

        <button
          type="submit"
          className="w-full mt-4 mb-3 bg-indigo-500 hover:bg-indigo-600/90 active:scale-95 transition py-2.5 rounded-full text-white font-medium cursor-pointer"
        >
          Sign Up
        </button>

        <p className="text-center mt-4">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-blue-500 underline hover:text-blue-600"
          >
            Login Now
          </a>
        </p>
      </form>
    </div>
  );
};

export default Register;
