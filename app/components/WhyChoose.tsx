export default function WhyChoose() {
  const features = [
    {
      icon: "🌿",
      title: "Hidden Places",
      description:
        "Discover destinations beyond the tourist trail.",
    },
    {
      icon: "🏔️",
      title: "Adventure",
      description:
        "Experience trekking, camping and exploration.",
    },
    {
      icon: "📷",
      title: "Photography",
      description:
        "Capture unforgettable moments everywhere.",
    },
    {
      icon: "❤️",
      title: "Community",
      description:
        "Share stories and inspire fellow travelers.",
    },
  ];

  return (
    <section className="py-24 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-16">
          Why Choose ENIGMA?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-3xl shadow-lg p-8 hover:scale-105 transition"
            >
              <div className="text-5xl mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}