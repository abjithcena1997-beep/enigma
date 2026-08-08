import DestinationCard from "./DestinationCard";

export default function FeaturedDestinations() {
  const destinations = [
    {
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
      title: "Swiss Alps",
      location: "Switzerland",
      rating: 4.9,
    },
    {
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200",
      title: "Bali",
      location: "Indonesia",
      rating: 4.8,
    },
    {
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200",
      title: "Kyoto",
      location: "Japan",
      rating: 4.9,
    },
  ];

  return (
    <section className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-white text-center">
          Featured Destinations
        </h2>

        <p className="mt-4 text-center text-gray-400 text-lg">
          Handpicked places for unforgettable journeys.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {destinations.map((place) => (
            <DestinationCard
              key={place.title}
              image={place.image}
              title={place.title}
              location={place.location}
              rating={place.rating}
            />
          ))}
        </div>
      </div>
    </section>
  );
}