
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-900 via-green-700 to-emerald-500 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-center text-white">
          ENIGMA
        </h1>

        <p className="text-center text-gray-200 mt-2">
          Discover the world with us
        </p>

        <form className="mt-8 space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-xl bg-white/20 border border-white/30 px-4 py-3 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-green-300"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-xl bg-white/20 border border-white/30 px-4 py-3 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-green-300"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700 transition"
          >
            Login
          </button>
          <div className="flex justify-end mt-2">
  <Link
    href="/forgot-password"
    className="text-sm text-green-200 hover:text-white"
  >
    Forgot Password?
  </Link>
</div>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-white/30"></div>
          <span className="px-3 text-white">OR</span>
          <div className="flex-1 h-px bg-white/30"></div>
        </div>

        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 rounded-xl bg-white py-3 font-medium hover:bg-gray-100 transition"
        >
          <FcGoogle size={22} />
          Continue with Google
        </button>

        <p className="mt-6 text-center text-gray-200">
  Don't have an account?{" "}
  <Link
    href="/signup"
    className="font-semibold text-green-200 hover:text-white"
  >
    Sign Up
  </Link>
</p>
      </div>
    </main>
  );
}