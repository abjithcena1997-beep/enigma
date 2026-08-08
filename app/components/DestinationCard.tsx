"use client";

import { motion } from "framer-motion";

type Props = {
  image: string;
  title: string;
  location: string;
  rating: number;
};

export default function DestinationCard({
  image,
  title,
  location,
  rating,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="group overflow-hidden rounded-3xl bg-slate-900 shadow-2xl transition duration-500 hover:-translate-y-3 hover:shadow-emerald-500/20"
    >
      <div className="relative h-80 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        <button className="absolute right-4 top-4 rounded-full bg-white/80 p-2 backdrop-blur transition hover:scale-110">
          ❤️
        </button>

        <div className="absolute bottom-5 left-5 text-white">
          <h3 className="text-2xl font-bold">{title}</h3>
          <p className="text-gray-200">📍 {location}</p>
        </div>
      </div>

      <div className="flex items-center justify-between p-5">
        <div>
          <p className="font-semibold text-yellow-400">⭐ {rating}</p>
          <p className="text-gray-400">Starting from</p>
        </div>

        <div className="text-right">
          <h4 className="text-2xl font-bold text-white">$299</h4>

          <button className="mt-2 rounded-full bg-emerald-500 px-5 py-2 text-white transition hover:bg-emerald-600 hover:scale-105">
            Book Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}