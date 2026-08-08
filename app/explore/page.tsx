import DestinationCard from "../components/DestinationCard";

export default function ExplorePage() {
  const destinations = [
    {
      name: "Manali",
      country: "India 🇮🇳",
      image:
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800",
    },
    {
      name: "Swiss Alps",
      country: "Switzerland 🇨🇭",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    },
    {
      name: "Bali",
      country: "Indonesia 🇮🇩",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    },
    {
      name: "Santorini",
      country: "Greece 🇬🇷",
      image:
        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
    },
    {
      name: "Kyoto",
      country: "Japan 🇯🇵",
      image:
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    },
    {
      name: "Banff",
      country: "Canada 🇨🇦",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-900 px-6 py-10">
      <h1 className="text-5xl font-bold text-white">
        Explore Destinations 🌍
      </h1>

      <p className="mt-2 text-gray-300">
        Find your next unforgettable adventure.
      </p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((place) => (
          <DestinationCard
  key={place.name}
  title={place.name}
  location={place.country}
  image={place.image}
  rating={4.8}
/>
        ))}
      </div>
    </main>
  );
}