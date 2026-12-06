import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const { loading, handelRegister } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handelRegister({ username, email, password });
    navigate("/");
  };

  if (loading) {
    return (
      <main>
        <h1>Loading.....</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex justify-center items-center px-4">
      <div className="form-container w-full max-w-md bg-[#261f32] p-8 sm:p-10 rounded-lg">
        <h1 className="text-3xl font-bold text-center text-[#fbfafb] mb-4 pb-4">
          Register Page
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="input-group flex flex-col gap-3">
            <label
              htmlFor="email"
              className="text-sm font-medium text-[#fbfafb]"
            >
              Username
            </label>
            <input
              onChange={(e) => {
                setUsername(e.target.value);
              }}
              type="text"
              id="username"
              name="username"
              placeholder="Enter Your Username"
              className="w-full px-4 py-3 rounded-lg border border-[#86819e] bg-[#41394f] text-[#fbfafb] placeholder-[#fbfafb] transition focus:outline-none focus:bg-[#41394f] focus:border-indigo-500"
            />
            <label
              htmlFor="email"
              className="text-sm font-medium text-[#fbfafb]"
            >
              Email
            </label>
            <input
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              type="email"
              id="email"
              name="email"
              placeholder="Enter Your Email Address"
              className="w-full px-4 py-3 rounded-lg border border-[#86819e] bg-[#41394f] text-[#fbfafb] placeholder-[#fbfafb] transition focus:outline-none focus:bg-[#41394f] focus:border-indigo-500"
            />
          </div>

          <div className="input-group flex flex-col gap-3">
            <label
              htmlFor="password"
              className="text-sm font-medium text-[#fbfafb]"
            >
              Password
            </label>
            <input
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              type="password"
              id="password"
              name="password"
              placeholder="Enter Your Password"
              className="w-full px-4 py-3 rounded-lg border border-[#86819e] bg-[#41394f] text-[#fbfafb] placeholder-[#fbfafb] transition focus:outline-none focus:bg-[#41394f] focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="button primary-button w-full py-3 my-3 px-6 rounded-lg bg-[#594ba0] text-white font-semibold shadow-md transition hover:bg-[#7661db] focus:outline-none active:scale-[0.98] cursor-pointer"
          >
            Register
          </button>
        </form>

        <p className="login-text text-[#fbfafb] text-sm">
          Already have an account?{" "}
          <Link to={"/login"} className="text-[#a99bbf] hover:text-[#c4b5d8]">
            Login
          </Link>{" "}
        </p>
      </div>
    </main>
  );
};

export default Register;
