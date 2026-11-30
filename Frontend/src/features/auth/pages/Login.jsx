import React from "react";

const Login = () => {
  return (
    <main className="min-h-screen flex justify-center items-center px-4">
      <div className="form-container w-full max-w-md bg-[#261f32] p-8 sm:p-10 rounded-lg">
        <h1 className="text-3xl font-bold text-center text-[#fbfafb] mb-4 pb-4">
          Login Page
        </h1>

        <form className="space-y-6">
          <div className="input-group flex flex-col gap-3">
            <label
              htmlFor="email"
              className="text-sm font-medium text-[#fbfafb]"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter Your Email Address"
              className="w-full px-4 py-3 rounded-lg border border-[#86819e] bg-[#41394f] text-[#fbfafb] placeholder-[#fbfafb] transition focus:outline-none focus:bg-[#41394f] focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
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
              type="password"
              id="password"
              name="password"
              placeholder="Enter Your Password"
              className="w-full px-4 py-3 rounded-lg border border-[#86819e] bg-[#41394f] text-[#fbfafb] placeholder-[#fbfafb] transition focus:outline-none focus:bg-[#41394f] focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          <button
            type="submit"
            className="button primary-button w-full py-3 my-3 px-6 rounded-lg bg-[#594ba0] text-white font-semibold shadow-md transition hover:bg-[#7661db] focus:outline-none focus:ring-4 focus:ring-indigo-300 active:scale-[0.98]"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
};

export default Login;
