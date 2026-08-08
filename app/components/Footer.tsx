import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <h2 className="text-3xl font-bold text-emerald-400">
              🌿 ENIGMA
            </h2>
            <p className="mt-4 text-gray-400">
              Discover breathtaking destinations and create unforgettable memories.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Explore</h3>
            <ul className="space-y-2">
              <li><Link href="/explore">Explore</Link></li>
              <li><Link href="/dashboard">Dashboard</Link></li>
              <li><Link href="/login">Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Company</h3>
            <ul className="space-y-2">
              <li>About Us</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Follow Us</h3>
            <div className="flex gap-4 text-2xl">
              <span>📷</span>
              <span>🐦</span>
              <span>📘</span>
              <span>▶️</span>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          © 2026 ENIGMA. All rights reserved.
        </div>
      </div>
    </footer>
  );
}