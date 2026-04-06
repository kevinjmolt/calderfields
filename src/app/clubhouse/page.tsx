import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { Utensils, Wine, Users, Tv, Wifi, ShowerHead, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

const facilities = [
  {
    icon: Utensils,
    title: "Lakeview Restaurant",
    description: "Overlooking the golf course and fountain, our restaurant offers the perfect setting for a business lunch, peaceful meal, or family party. Enjoy table service from our friendly team whilst ordering from our extensive menu.",
    image: "/assets/existing/lakeview-restaurant.jpg",
  },
  {
    icon: Wine,
    title: "Alan's Sports Lounge",
    description: "The comfy seats in our golfers' lounge and conservatory provide a relaxed and welcoming atmosphere after a game. The conservatory features a log burner lit through winter, creating a cosy environment. Pool table, Sky Sports, and background music complete the experience.",
    image: "/assets/existing/golfers-lounge.jpg",
  },
  {
    icon: Users,
    title: "The Calderfields Suite",
    description: "Our indoor marquee with pure white drapes and crystal fixings creates the dream atmosphere for weddings, events, and celebrations. Bose surround sound and mood lighting throughout. French windows open onto a seated patio overlooking the golf course.",
    image: "/assets/existing/clubhouse-event.jpg",
  },
  {
    icon: Wifi,
    title: "The Aldridge Suite",
    description: "Our latest addition - a plush new conference suite complete with HD projector screen, Wi-Fi, laptop and mic points, board room style seating, and refreshment making facilities. Cutting-edge facilities for high-class conferencing.",
    image: "/assets/existing/clubhouse-reception.jpg",
  },
];

const amenities = [
  { icon: Tv, title: "Sky Sports", description: "Live sports in Alan's Sports Lounge" },
  { icon: Wifi, title: "Free Wi-Fi", description: "Available throughout the clubhouse" },
  { icon: ShowerHead, title: "Locker Rooms", description: "American Oak lockers with showers" },
  { icon: Clock, title: "Cashless", description: "Bar and restaurant are completely cashless" },
];

const openingHours = [
  { season: "Spring", dates: "1 March - 30 April", hours: "07:00 - 20:00" },
  { season: "Summer", dates: "1 May - 15 October", hours: "07:00 - 22:00" },
  { season: "Autumn", dates: "16 October - 15 December", hours: "07:30 - 20:00" },
  { season: "Winter", dates: "16 December - 29 February", hours: "08:00 - 19:00" },
];

export default function ClubhousePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center">
        <Image
          src="/assets/existing/clubhouse-lounge.jpg"
          alt="Calderfields Clubhouse"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container-custom">
          <FadeIn>
            <div className="hero-content max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">The Clubhouse</h1>
              <p className="text-lg md:text-xl text-white/90">
                Exceptional facilities for dining, relaxation, events, and business in a stunning setting.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <p className="text-accent font-medium mb-2">Welcome</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                Your Home from Home
              </h2>
              <p className="text-charcoal/80 text-lg leading-relaxed">
                Our clubhouse offers a range of facilities to suit every occasion. Whether you are 
                looking for a relaxed drink after your round, a fine dining experience with stunning 
                views, or a venue for your special event, Calderfields delivers exceptional quality 
                and service.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium mb-2">Facilities</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                Something for Everyone
              </h2>
            </div>
          </FadeIn>

          <div className="space-y-20">
            {facilities.map((facility, index) => (
              <div key={facility.title} className="grid lg:grid-cols-2 gap-12 items-center">
                <FadeIn className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative h-[300px] lg:h-[400px] rounded-lg overflow-hidden">
                    <Image
                      src={facility.image}
                      alt={facility.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </FadeIn>
                <FadeIn delay={0.2} className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div>
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <facility.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-charcoal">
                      {facility.title}
                    </h3>
                    <p className="text-charcoal/80 leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium mb-2">Amenities</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                At Your Service
              </h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
              <FadeIn key={amenity.title} delay={index * 0.1}>
                <div className="bg-white rounded-lg p-6 text-center h-full">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <amenity.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-charcoal">{amenity.title}</h3>
                  <p className="text-charcoal/70 text-sm">{amenity.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Opening Hours */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <FadeIn>
              <div>
                <p className="text-accent font-medium mb-2">Opening Times</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  When We're Open
                </h2>
                <p className="text-charcoal/80 mb-8 leading-relaxed">
                  Our clubhouse opening hours vary throughout the year to match the seasons and 
                  daylight hours. Please note these are guidelines and the Duty Manager's discretion 
                  will be used depending on the level of business.
                </p>
                <div className="bg-cream rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th className="px-6 py-4 text-left">Season</th>
                        <th className="px-6 py-4 text-left">Dates</th>
                        <th className="px-6 py-4 text-left">Hours</th>
                      </tr>
                    </thead>
                    <tbody>
                      {openingHours.map((row, index) => (
                        <tr key={row.season} className={index % 2 === 0 ? "bg-white" : "bg-cream"}>
                          <td className="px-6 py-4 font-medium text-charcoal">{row.season}</td>
                          <td className="px-6 py-4 text-charcoal/70">{row.dates}</td>
                          <td className="px-6 py-4 text-charcoal/70">{row.hours}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative h-[400px] lg:h-full min-h-[400px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/cabins-night-2.jpg"
                  alt="Calderfields at night"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Dining */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/autumn-morning.jpg"
                  alt="Dining at Calderfields"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div>
                <p className="text-accent font-medium mb-2">Dining</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  Exceptional Cuisine
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  From the perfect breakfast to that special celebration through to fine dining, 
                  Calderfields is the place to enjoy great food whatever the occasion. Our 
                  5-star rated, award-winning chefs prepare everything fresh using quality ingredients.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-charcoal/80">Full English breakfast</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-charcoal/80">Business lunch menus</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-charcoal/80">A la carte evening dining</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-charcoal/80">Golfer's bacon sandwiches</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-charcoal/80">Special dietary requirements catered for</span>
                  </li>
                </ul>
                <Link href="/contact" className="btn-outline">
                  Make a Reservation
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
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
                Plan Your Event
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                From weddings to conferences, private parties to corporate events, our clubhouse 
                provides the perfect venue. Contact us to discuss your requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary bg-white text-primary hover:bg-cream">
                  Enquire Now
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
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
