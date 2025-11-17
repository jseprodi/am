import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-vintage-tan to-vintage-cream py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-vintage-dark mb-6 font-serif">
            Welcome to Our Historical Coffee & Tea Shop
          </h1>
          <p className="text-xl md:text-2xl text-vintage-dark/80 mb-8">
            Handcrafted with care, served with history. Join us at reenactment events
            across the country as we bring traditional brewing methods to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="bg-vintage-brown text-vintage-cream px-8 py-3 rounded-lg text-lg font-semibold hover:bg-vintage-brown/90 transition-colors"
            >
              Shop Our Products
            </Link>
            <Link
              href="/events"
              className="bg-vintage-dark text-vintage-cream px-8 py-3 rounded-lg text-lg font-semibold hover:bg-vintage-dark/90 transition-colors"
            >
              Find Us at Events
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-vintage-dark mb-12 font-serif">
            What We Offer
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-vintage-cream rounded-lg">
              <div className="text-4xl mb-4">☕</div>
              <h3 className="text-xl font-bold mb-2 text-vintage-dark">Handcrafted Coffee</h3>
              <p className="text-vintage-dark/70">
                Traditional brewing methods and carefully selected beans for an authentic
                historical experience.
              </p>
            </div>
            <div className="text-center p-6 bg-vintage-cream rounded-lg">
              <div className="text-4xl mb-4">🍵</div>
              <h3 className="text-xl font-bold mb-2 text-vintage-dark">Artisan Tea</h3>
              <p className="text-vintage-dark/70">
                Premium teas sourced and prepared using time-honored techniques from
                different historical periods.
              </p>
            </div>
            <div className="text-center p-6 bg-vintage-cream rounded-lg">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bold mb-2 text-vintage-dark">Handmade Goods</h3>
              <p className="text-vintage-dark/70">
                Unique, handcrafted items made with traditional methods and historical
                authenticity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 bg-vintage-cream">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-vintage-dark mb-6 font-serif">
            Our Story
          </h2>
          <p className="text-lg text-vintage-dark/80 leading-relaxed mb-4">
            We travel to historical reenactment events across the country, setting up our
            tent and bringing the authentic experience of historical coffee and tea
            preparation to life. Each cup is brewed with care, using traditional methods
            that honor the past while delighting modern palates.
          </p>
          <p className="text-lg text-vintage-dark/80 leading-relaxed">
            From our carefully selected beans and leaves to our handmade goods, everything
            we offer is crafted with attention to detail and a deep respect for historical
            traditions.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-vintage-dark text-vintage-cream">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 font-serif">Join Us on Our Journey</h2>
          <p className="text-xl mb-8">
            Follow our blog to learn about our process, historical brewing methods, and
            the stories behind our products.
          </p>
          <Link
            href="/blog"
            className="inline-block bg-vintage-brown text-vintage-cream px-8 py-3 rounded-lg text-lg font-semibold hover:bg-vintage-brown/90 transition-colors"
          >
            Read Our Blog
          </Link>
        </div>
      </section>
    </div>
  );
}

