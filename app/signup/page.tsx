import Link from "next/link";

export default function SignUpPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-900 via-green-700 to-emerald-500 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-center text-white">
          Create Account
        </h1>

        <p className="text-center text-gray-200 mt-2">
          Join ENIGMA and start exploring.
        </p>

        <form className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full rounded-xl bg-white/20 border border-white/30 px-4 py-3 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-green-300"
          />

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

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full rounded-xl bg-white/20 border border-white/30 px-4 py-3 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-green-300"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700 transition"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-gray-200">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-green-200 hover:text-white"
          >
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}