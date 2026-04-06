import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { Bed, Bath, Tv, Coffee, Wifi, Car, ArrowRight, Award, Star } from "lucide-react";
import Link from "next/link";

const cabinFeatures = [
  { icon: Bed, title: "Comfortable Beds", description: "Twin or double bed configurations available" },
  { icon: Bath, title: "En-suite Bathroom", description: "Double tray walk-in shower with marble and granite" },
  { icon: Tv, title: "Freeview TV", description: "Entertainment at your fingertips" },
  { icon: Coffee, title: "Tea & Coffee", description: "Making facilities in every cabin" },
  { icon: Wifi, title: "Free Wi-Fi", description: "Stay connected throughout your stay" },
  { icon: Car, title: "Free Parking", description: "Just 100 yards from your cabin" },
];

export default function AccommodationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center">
        <Image
          src="/assets/existing/cabins-night.jpg"
          alt="Log cabins at Calderfields"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container-custom">
          <FadeIn>
            <div className="hero-content max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-6 h-6 text-accent" />
                <span className="text-white/90 font-medium">Booking.com Traveller Review Awards 2026</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Luxury Log Cabins</h1>
              <p className="text-lg md:text-xl text-white/90">
                20 modern log cabins overlooking the 18th fairway, perfect for golf breaks, weddings, or a peaceful retreat.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <p className="text-accent font-medium mb-2">Stay With Us</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  Your Home in the Countryside
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Whether you are a company representative looking to get your head down after a 
                  long day in the car or you wish to take an extended break to escape the hustle 
                  of everyday life, our log cabins make the perfect location.
                </p>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Set in over 200 acres of beautiful scenic countryside, each cabin sits proudly 
                  overlooking our parkland golf course and fishing lake. The cabins are south facing 
                  so you are met every morning with the rising sun and if you are lucky by the gentle 
                  natter of our resident deer and other fabulous wildlife found onsite.
                </p>
                <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                  <Star className="w-8 h-8 text-accent fill-accent" />
                  <div>
                    <p className="font-bold text-charcoal">Top Partner Award</p>
                    <p className="text-sm text-charcoal/70">Booking.com Traveller Review Awards 2026</p>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/log-cabins-exterior.jpg"
                  alt="Log cabins exterior"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Cabin Features */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium mb-2">Amenities</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                Everything You Need
              </h2>
              <p className="text-charcoal/70">
                Our cabins are thoughtfully designed and tastefully finished to ensure a comfortable stay.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cabinFeatures.map((feature, index) => (
              <FadeIn key={feature.title} delay={index * 0.1}>
                <div className="bg-cream rounded-lg p-6 h-full">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-charcoal">{feature.title}</h3>
                  <p className="text-charcoal/70">{feature.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Interior */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-[250px] rounded-lg overflow-hidden">
                  <Image
                    src="/assets/existing/cabin-interior-1.jpg"
                    alt="Cabin interior"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[250px] rounded-lg overflow-hidden">
                  <Image
                    src="/assets/existing/cabin-interior-2.jpg"
                    alt="Cabin bathroom"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[250px] rounded-lg overflow-hidden col-span-2">
                  <Image
                    src="/assets/existing/cabins-angle-view.jpg"
                    alt="Cabins exterior view"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="order-1 lg:order-2">
              <div>
                <p className="text-accent font-medium mb-2">Comfort & Style</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  Thoughtfully Designed
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Each cabin comes with Freeview television, twins or double bed, tea/coffee making 
                  facilities, single wardrobe, writer's desk, and spacious en-suite with a double 
                  tray walk-in shower - all tastefully finished with a marble and granite interior.
                </p>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Located just 100 yards from our free car park and with no steps to negotiate, 
                  the cabins lend themselves perfectly to any disabled or elderly guests who would 
                  normally struggle with large hotel infrastructure.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-charcoal/80">South facing for morning sun</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-charcoal/80">Accessible design - no steps</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-charcoal/80">Wildlife views from your window</span>
                  </li>
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Dining */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <p className="text-accent font-medium mb-2">Dining</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  Breakfast & Dining
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  If you treat yourself and upgrade to breakfast, you will be seated the following 
                  morning in our Civil Suite where you can choose from a Full English breakfast with 
                  tea and coffee and help yourself to a buffet style breakfast station of toast, 
                  cereals, and juices.
                </p>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Dining couldn't be easier! With our Lakeview restaurant onsite you can drop off 
                  your bags and unwind with a cold beverage before selecting from an extensive menu 
                  all freshly prepared by our 5-star rated, award-winning Chefs.
                </p>
                <p className="text-charcoal/80 leading-relaxed">
                  Our menus cater for everyone! From a delicious golfer's bacon sandwich to a more 
                  filling option such as our homemade chicken and leek pies, if you are looking for 
                  hearty food, you need look no further!
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/lakeview-restaurant.jpg"
                  alt="Lakeview Restaurant"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Golf Breaks */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn className="order-2 lg:order-1">
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/golfers-cabins.jpg"
                  alt="Golf break at Calderfields"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="order-1 lg:order-2">
              <div>
                <p className="text-accent font-medium mb-2">Stay & Play</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  The Perfect Golf Break
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Combine your accommodation with our exceptional golf facilities for the ultimate 
                  golf break. Our Stay & Play packages start from just £68 per person and include 
                  overnight accommodation, breakfast, and golf.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                    <span className="text-charcoal/80">Arrival catering available</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                    <span className="text-charcoal/80">Optional starter on the 1st tee</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                    <span className="text-charcoal/80">Course marshal with refreshment buggy</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                    <span className="text-charcoal/80">Practice facilities access</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                    <span className="text-charcoal/80">3-course dinner in Lakeview Restaurant</span>
                  </li>
                </ul>
                <Link href="/visit" className="btn-outline">
                  View Packages
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Service */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <p className="text-accent font-medium mb-2">Our Promise</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                Flexible & Accommodating
              </h2>
              <p className="text-charcoal/80 text-lg leading-relaxed mb-8">
                Upon booking you are welcome to ask for an early check-in or late check-out and 
                if we can, we will! Our job is to make your stay as easy, memorable, and relaxing 
                as possible.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://emea.littlehotelier.com/properties/calderfieldsgolfandcountryclub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Book Your Stay
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
                <Link href="/contact" className="btn-outline">
                  Contact Us
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
