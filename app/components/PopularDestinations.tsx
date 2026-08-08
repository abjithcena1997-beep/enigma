"use client";

import { motion } from "framer-motion";

const destinations = [
  {
    name: "Santorini",
    country: "Greece",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200",
  },
  {
    name: "Maldives",
    country: "Maldives",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200",
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
  },
  {
    name: "Bali",
    country: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200",
  },
];

export default function PopularDestinations() {
  return (
    <section className="bg-slate-950 py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-bold text-white"
        >
          Popular Destinations
        </motion.h2>

        <p className="mt-4 text-center text-gray-400 text-lg">
          Discover the world's most loved places.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {destinations.map((place) => (
            <motion.div
              key={place.name}
              whileHover={{ scale: 1.03 }}
              className="relative h-96 overflow-hidden rounded-3xl"
            >
              <img
                src={place.image}
                alt={place.name}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="absolute bottom-8 left-8">
                <h3 className="text-4xl font-bold text-white">
                  {place.name}
                </h3>

                <p className="text-xl text-gray-200">
                  📍 {place.country}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}