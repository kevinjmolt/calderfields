import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

const galleryImages = [
  {
    src: "/assets/existing/course-aerial-view.jpg",
    alt: "Aerial view of Calderfields golf course",
    category: "Course",
  },
  {
    src: "/assets/existing/first-tee-fountain.jpg",
    alt: "First tee with fountain",
    category: "Course",
  },
  {
    src: "/assets/existing/course-bunker.jpg",
    alt: "Bunker on the course",
    category: "Course",
  },
  {
    src: "/assets/existing/fountain-feature.jpg",
    alt: "Water fountain feature",
    category: "Course",
  },
  {
    src: "/assets/existing/buggy-on-course.jpg",
    alt: "Golf buggy on the course",
    category: "Course",
  },
  {
    src: "/assets/existing/autumn-morning.jpg",
    alt: "Autumn morning at Calderfields",
    category: "Course",
  },
  {
    src: "/assets/existing/log-cabins-exterior.jpg",
    alt: "Log cabins exterior",
    category: "Accommodation",
  },
  {
    src: "/assets/existing/cabins-night.jpg",
    alt: "Cabins at night",
    category: "Accommodation",
  },
  {
    src: "/assets/existing/cabins-night-2.jpg",
    alt: "Cabins evening view",
    category: "Accommodation",
  },
  {
    src: "/assets/existing/cabins-angle-view.jpg",
    alt: "Cabins angled view",
    category: "Accommodation",
  },
  {
    src: "/assets/existing/cabin-interior-1.jpg",
    alt: "Cabin interior",
    category: "Accommodation",
  },
  {
    src: "/assets/existing/cabin-interior-2.jpg",
    alt: "Cabin bathroom",
    category: "Accommodation",
  },
  {
    src: "/assets/existing/golfers-cabins.jpg",
    alt: "Golfers at cabins",
    category: "Accommodation",
  },
  {
    src: "/assets/existing/lakeview-restaurant.jpg",
    alt: "Lakeview Restaurant",
    category: "Clubhouse",
  },
  {
    src: "/assets/existing/golfers-lounge.jpg",
    alt: "Alan's Sports Lounge",
    category: "Clubhouse",
  },
  {
    src: "/assets/existing/clubhouse-lounge.jpg",
    alt: "Clubhouse lounge",
    category: "Clubhouse",
  },
  {
    src: "/assets/existing/clubhouse-event.jpg",
    alt: "Event in clubhouse",
    category: "Clubhouse",
  },
  {
    src: "/assets/existing/clubhouse-reception.jpg",
    alt: "Clubhouse reception",
    category: "Clubhouse",
  },
  {
    src: "/assets/existing/trackman-simulator.jpg",
    alt: "Trackman simulator",
    category: "Facilities",
  },
  {
    src: "/assets/existing/golf-buggy-1.jpg",
    alt: "Golf buggy",
    category: "Facilities",
  },
  {
    src: "/assets/existing/golf-buggy-2.jpg",
    alt: "Golf buggy detail",
    category: "Facilities",
  },
  {
    src: "/assets/existing/play-and-stay.jpg",
    alt: "Play and stay package",
    category: "Activities",
  },
  {
    src: "/assets/existing/welcome-sign.jpg",
    alt: "Welcome to Calderfields",
    category: "General",
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-20 md:py-28">
        <div className="container-custom">
          <FadeIn>
            <div className="hero-content text-center max-w-2xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Gallery</h1>
              <p className="text-lg md:text-xl text-white/90">
                Explore Calderfields through our photo gallery. From our championship course to our luxury accommodation and exceptional facilities.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <FadeIn key={image.src} delay={index * 0.05}>
                <div className="group relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-200">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-xs font-medium text-white/80 uppercase tracking-wider">
                        {image.category}
                      </span>
                      <p className="text-white font-medium">{image.alt}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center hero-content">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Experience It Yourself
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Pictures tell only part of the story. Visit Calderfields and discover why we're considered a hidden gem in the West Midlands.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://www.brsgolf.com/calderfields"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary bg-white text-primary hover:bg-cream"
                >
                  Book a Visit
                </a>
                <a href="tel:01922632243" className="btn-secondary">
                  Call 01922 632243
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
