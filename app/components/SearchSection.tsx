"use client";

import { motion } from "framer-motion";
import { Search, MapPin, Plane, Sparkles } from "lucide-react";

export default function SearchSection() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-slate-950" />

      {/* Floating Blur */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">

        <div className="mx-auto max-w-6xl text-center">

          {/* Badge */}

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl px-5 py-2 text-white"
          >
            <Sparkles size={18} />
            Trusted by 10,000+ Travelers
          </motion.div>

          {/* Heading */}

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mt-8 text-5xl font-extrabold leading-tight text-white md:text-7xl xl:text-8xl"
          >
            Discover the World
            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-green-300 to-cyan-300 bg-clip-text text-transparent">
              with ENIGMA
            </span>
          </motion.h1>

          {/* Subtitle */}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .4 }}
            className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-200 md:text-2xl"
          >
            Discover breathtaking destinations, hidden gems,
            luxury adventures and unforgettable journeys—
            all in one beautiful place.
          </motion.p>

          {/* Search Box */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .6 }}
            className="mx-auto mt-12 max-w-5xl rounded-3xl border border-white/20 bg-white/10 p-4 backdrop-blur-2xl shadow-2xl"
          >

            <div className="flex flex-col gap-4 lg:flex-row">

              <div className="flex flex-1 items-center rounded-2xl bg-white px-5 py-4">

                <Search className="text-gray-500" />

                <input
                  type="text"
                  placeholder="Search destinations..."
                  className="ml-3 w-full bg-transparent text-lg text-gray-700 outline-none"
                />

              </div>

              <div className="flex flex-1 items-center rounded-2xl bg-white px-5 py-4">

                <MapPin className="text-gray-500" />

                <input
                  type="text"
                  placeholder="Location"
                  className="ml-3 w-full bg-transparent text-lg text-gray-700 outline-none"
                />

              </div>

              <button className="rounded-2xl bg-emerald-500 px-10 py-4 text-lg font-semibold text-white transition duration-300 hover:scale-105 hover:bg-emerald-600">

                Explore

              </button>

            </div>

          </motion.div>
          {/* Action Buttons */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row"
          >
            <button className="rounded-full bg-emerald-500 px-10 py-4 text-lg font-semibold text-white shadow-xl transition hover:scale-105 hover:bg-emerald-600">
              ✈️ Explore Now
            </button>

            <button className="rounded-full border border-white/30 bg-white/10 px-10 py-4 text-lg font-semibold text-white backdrop-blur-xl transition hover:bg-white/20">
              🤖 Plan My Trip
            </button>
          </motion.div>

          {/* Statistics */}

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mx-auto mt-20 max-w-5xl rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-2xl shadow-2xl"
          >
            <div className="grid grid-cols-1 gap-8 text-center text-white sm:grid-cols-3">
              <div>
                <h2 className="text-5xl font-extrabold text-emerald-400">
                  10K+
                </h2>
                <p className="mt-2 text-lg text-gray-200">
                  Happy Travelers
                </p>
              </div>

              <div>
                <h2 className="text-5xl font-extrabold text-emerald-400">
                  120+
                </h2>
                <p className="mt-2 text-lg text-gray-200">
                  Destinations
                </p>
              </div>

              <div>
                <h2 className="text-5xl font-extrabold text-emerald-400">
                  4.9★
                </h2>
                <p className="mt-2 text-lg text-gray-200">
                  Average Rating
                </p>
              </div>
            </div>
          </motion.div>

          {/* Scroll Indicator */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="mt-16 flex flex-col items-center text-white"
          >
            <p className="mb-3 text-sm tracking-[0.3em] uppercase text-gray-300">
              Scroll Down
            </p>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.8,
              }}
              className="text-3xl"
            >
              ↓
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}