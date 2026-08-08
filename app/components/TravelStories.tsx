export default function TravelStories() {
  const stories = [
    {
      title: "Life in the Himalayas",
      description: "Experience the breathtaking beauty of the world's highest mountains.",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Exploring Spiti Valley",
      description: "A road trip through one of India's most beautiful valleys.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Morning in Munnar",
      description: "Wake up to endless tea plantations and misty hills.",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-16">
          Travel Stories
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story) => (
            <div
              key={story.title}
              className="rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition duration-300"
            >
              <img
                src={story.image}
                alt={story.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">
                  {story.title}
                </h3>

                <p className="text-gray-600 mb-6">
                  {story.description}
                </p>

                <button className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition">
                  Read Story →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}