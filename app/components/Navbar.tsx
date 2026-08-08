"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto mt-5 flex w-[95%] max-w-7xl items-center justify-between rounded-2xl border border-white/15 bg-black/30 px-8 py-4 backdrop-blur-2xl shadow-2xl">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-extrabold tracking-wide text-white"
        >
          <span className="text-emerald-400">E</span>NIGMA
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 text-[17px] font-medium text-white md:flex">

          <Link
            href="/"
            className="transition hover:text-emerald-400"
          >
            Home
          </Link>

          <Link
            href="/explore"
            className="transition hover:text-emerald-400"
          >
            Explore
          </Link>

          <Link
            href="/dashboard"
            className="transition hover:text-emerald-400"
          >
            Dashboard
          </Link>

          <Link
            href="/wishlist"
            className="transition hover:text-emerald-400"
          >
            Wishlist
          </Link>
        </div>

        {/* Right Buttons */}
        <div className="hidden items-center gap-4 md:flex">

          <Link
            href="/login"
            className="rounded-full border border-white/20 px-6 py-2.5 text-white transition hover:bg-white/10"
          >
            Login
          </Link>

          <Link
            href="/explore"
            className="rounded-full bg-emerald-500 px-7 py-2.5 font-semibold text-white shadow-lg transition duration-300 hover:scale-105 hover:bg-emerald-600"
          >
            Plan Trip
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button className="text-3xl text-white md:hidden">
          ☰
        </button>

      </nav>
    </header>
  );
}