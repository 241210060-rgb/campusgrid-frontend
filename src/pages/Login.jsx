import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 via-purple-300 to-purple-400 relative overflow-hidden">
      
      {/* Subtle dotted pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(white 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      ></div>

      {/* Glow + Card Wrapper */}
      <div className="relative z-10 animate-fadeIn">

        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-purple-600 rounded-3xl blur-2xl opacity-30"></div>

        {/* Login Card */}
        <div className="backdrop-blur-lg bg-white/30 p-10 rounded-3xl shadow-2xl w-96 border border-white/40 relative transform transition duration-500 hover:scale-[1.02]">     
          <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-purple-800 to-purple-500 bg-clip-text text-transparent mb-8 tracking-tight">
            Welcome Back
          </h2>

          {/* Email */}
          <div className="relative mb-5">
            <input
              type="email"
              placeholder=" "
              className="peer w-full p-3 rounded-xl bg-white/70 border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <label className="absolute left-3 top-[-10px] text-sm text-purple-700 bg-white/70 px-1 rounded transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500">
              Email
            </label>
          </div>

          {/* Password */}
          <div className="relative mb-6">
            <input
              type={showPassword ? "text" : "password"}
              placeholder=" "
              className="peer w-full p-3 pr-10 rounded-xl bg-white/70 border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-purple-700"
            >
              {showPassword ? "🙈" : "👁"}
            </button>

            <label className="absolute left-3 top-[-10px] text-sm text-purple-700 bg-white/70 px-1 rounded transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500">
              Password
            </label>
          </div>

          <button
  onClick={() => navigate("/dashboard")}
  className="w-full bg-purple-700 text-white py-3 rounded-xl font-semibold shadow-md transition duration-300 hover:bg-purple-800 hover:scale-[1.02] active:scale-[0.98]"
>
  Login
</button>

          <p className="text-center text-sm text-purple-900 mt-6">
            Don’t have an account?{" "}
            <span className="font-semibold cursor-pointer">Sign up</span>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;
