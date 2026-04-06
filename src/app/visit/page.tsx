import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { MapPin, Clock, Shirt, Car, Phone, ArrowRight, Users, Calendar } from "lucide-react";
import Link from "next/link";

const societyPackages = [
  {
    title: "Society Golf Day",
    price: "From £35",
    period: "per person",
    features: [
      "Arrival catering",
      "Optional starter on 1st tee",
      "Course marshal with refreshment buggy",
      "Nearest the pin and longest drive competitions",
      "Prize range available in pro shop",
      "10% discount voucher for golf shop",
      "Practice range balls at nominal fee",
      "Free short game practice facilities",
      "Buggy and trolley hire available",
      "Trackman 4 Simulator competitions",
      "Dining and presentation facilities",
    ],
  },
  {
    title: "Stay & Play Package",
    price: "From £68",
    period: "per person",
    features: [
      "All Society Golf Day inclusions",
      "Overnight stay in luxury log cabin",
      "Full English breakfast",
      "3-course dinner in Lakeview Restaurant",
      "Access to Alan's Sports Lounge",
      "Optional party tribute nights",
      "Local nightlife transfers available",
    ],
  },
];

const visitorInfo = [
  {
    icon: Clock,
    title: "Opening Hours",
    content: "Clubhouse hours vary by season. Spring: 07:00-20:00, Summer: 07:00-22:00, Autumn: 07:30-20:00, Winter: 08:00-19:00.",
  },
  {
    icon: Shirt,
    title: "Dress Code",
    content: "Smart casual dress required in clubhouse. Golf attire on course: collared shirts, tailored shorts or trousers, golf shoes.",
  },
  {
    icon: Car,
    title: "Getting Here",
    content: "Just minutes from M6 Junction 10. Free on-site parking available. Walsall train station nearby.",
  },
];

export default function VisitPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center">
        <Image
          src="/assets/existing/welcome-sign.jpg"
          alt="Welcome to Calderfields Golf Club"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container-custom">
          <FadeIn>
            <div className="hero-content max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Visit Us</h1>
              <p className="text-lg md:text-xl text-white/90">
                Plan your visit to Calderfields. Whether for a round of golf, a society day, or a stay-and-play break, we look forward to welcoming you.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Green Fees */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <p className="text-accent font-medium mb-2">Visitor Golf</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  Green Fees
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Visitors are welcome at Calderfields throughout the week, subject to tee time 
                  availability. We recommend booking in advance to secure your preferred time.
                </p>
                <div className="bg-white rounded-lg p-6 mb-6">
                  <p className="text-charcoal/70 mb-4">
                    Green fees vary by day and time. Please check our online booking system for 
                    current rates and availability.
                  </p>
                  <a
                    href="https://www.brsgolf.com/calderfields"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex"
                  >
                    Check Rates & Book
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-charcoal">Peak Times:</span>
                      <p className="text-charcoal/70 text-sm">Weekends and weekday mornings</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-charcoal">Society Bookings:</span>
                      <p className="text-charcoal/70 text-sm">Special rates for groups of 12+</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/fountain-feature.jpg"
                  alt="Calderfields golf course fountain"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Society Packages */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium mb-2">Group Golf</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                Society & Group Packages
              </h2>
              <p className="text-charcoal/70">
                The phrase "Hidden Gem" is sometimes overused, but this stunning parkland venue 
                set deep in the heart of the West Midlands really is a must-do on your list of 
                places to visit.
              </p>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-8">
            {societyPackages.map((pkg, index) => (
              <FadeIn key={pkg.title} delay={index * 0.1}>
                <div className="card h-full">
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-2 text-charcoal">{pkg.title}</h3>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                      <span className="text-charcoal/60 ml-2">{pkg.period}</span>
                    </div>
                    <ul className="space-y-3">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                          <span className="text-charcoal/80 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div className="mt-12 text-center">
              <p className="text-charcoal/70 mb-4">
                For society bookings and custom packages, please contact our team.
              </p>
              <a
                href="mailto:info@calderfieldsgolfclub.co.uk?subject=Society Booking Enquiry"
                className="btn-outline"
              >
                Enquire About Societies
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Visitor Information */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium mb-2">Before You Arrive</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                Visitor Information
              </h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {visitorInfo.map((info, index) => (
              <FadeIn key={info.title} delay={index * 0.1}>
                <div className="bg-white rounded-lg p-8 h-full">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <info.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-charcoal">{info.title}</h3>
                  <p className="text-charcoal/70">{info.content}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <FadeIn>
              <div>
                <p className="text-accent font-medium mb-2">Find Us</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  How to Find Us
                </h2>
                <div className="bg-cream rounded-lg p-6 mb-6">
                  <div className="flex items-start gap-4 mb-4">
                    <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-charcoal mb-1">Address</h3>
                      <p className="text-charcoal/70">
                        Calderfields Golf & Country Club<br />
                        Aldridge Road<br />
                        Walsall<br />
                        West Midlands<br />
                        WS4 2JS
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 mb-4">
                    <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-charcoal mb-1">Phone</h3>
                      <a href="tel:01922632243" className="text-charcoal/70 hover:text-primary">
                        01922 632243
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Car className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-charcoal mb-1">Directions</h3>
                      <ul className="text-charcoal/70 space-y-1">
                        <li>5 minutes from M6 Junction 10</li>
                        <li>Close to Walsall train station</li>
                        <li>Under 1 hour from Birmingham Airport</li>
                        <li>Under 1 hour from East Midlands Airport</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative h-[400px] lg:h-full min-h-[400px] rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps?q=Calderfields+Golf+Club+Aldridge+Road+Walsall+WS4+2JS&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Calderfields Golf Club Location"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center hero-content">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Book Your Visit
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Ready to experience Calderfields? Book your tee time online or contact us for society and group bookings.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://www.brsgolf.com/calderfields"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary bg-white text-primary hover:bg-cream"
                >
                  Book Tee Time
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
                <Link href="/contact" className="btn-secondary">
                  Contact Us
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
