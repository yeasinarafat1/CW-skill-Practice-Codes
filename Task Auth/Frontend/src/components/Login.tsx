import { useState } from "react";
import { useNavigate } from "react-router";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Include credentials if your Express backend sets an HTTP-only cookie
        credentials: "include", 
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success === false || !response.ok) {
        setError(data.message || "Invalid username or password.");
        return;
      }

     

      navigate(`/?user=${data.user.id}`);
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
          Login Now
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
          className="w-full border my-3 border-gray-500/30 outline-none focus:border-indigo-500 rounded-full py-2.5 px-4"
          type="text"
          placeholder="Enter your username"
          required
        />

        <input
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border mt-1 border-gray-500/30 outline-none focus:border-indigo-500 rounded-full py-2.5 px-4"
          type="password"
          placeholder="Enter your password"
          required
        />

        <div className="text-right py-4"></div>

        <button
          type="submit"
          className="w-full mb-3 bg-indigo-500 hover:bg-indigo-600/90 active:scale-95 transition py-2.5 rounded-full text-white font-medium cursor-pointer"
        >
          Log in
        </button>

        <p className="text-center mt-4">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-blue-500 underline hover:text-blue-600"
          >
            Signup Now
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;
