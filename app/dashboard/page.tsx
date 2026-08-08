import Navbar from "../components/Navbar";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-emerald-700">
      <Navbar />

      <div className="p-8">
        <h1 className="text-5xl font-bold text-white">
          Welcome to ENIGMA 🌍
        </h1>

        <p className="mt-2 text-gray-300">
          Plan your next unforgettable adventure.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <h2 className="text-2xl font-semibold text-white">
              ❤️ Wishlist
            </h2>

            <p className="mt-2 text-gray-300">
              Save all your dream destinations here.
            </p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <h2 className="text-2xl font-semibold text-white">
              🧳 My Trips
            </h2>

            <p className="mt-2 text-gray-300">
              View and manage your planned trips.
            </p>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <h2 className="text-2xl font-semibold text-white">
              🌍 Explore
            </h2>

            <p className="mt-2 text-gray-300">
              Discover amazing destinations around the world.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}