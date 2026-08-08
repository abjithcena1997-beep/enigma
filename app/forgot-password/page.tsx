import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-900 via-green-700 to-emerald-500 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-center text-white">
          Forgot Password
        </h1>

        <p className="text-center text-gray-200 mt-2">
          Enter your email to reset your password.
        </p>

        <form className="mt-8 space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-xl bg-white/20 border border-white/30 px-4 py-3 text-white placeholder-gray-200 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700 transition"
          >
            Send Reset Link
          </button>
        </form>

        <p className="mt-6 text-center text-gray-200">
          <Link
            href="/login"
            className="font-semibold text-green-200 hover:text-white"
          >
            Back to Login
          </Link>
        </p>
      </div>
    </main>
  );
}