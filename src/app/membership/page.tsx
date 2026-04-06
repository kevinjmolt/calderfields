import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { Check, ArrowRight, Users, Calendar, Percent, Award } from "lucide-react";
import Link from "next/link";

const membershipCategories = [
  {
    name: "Seven Days",
    price: "£1,045",
    period: "per year",
    description: "Full membership with unlimited golf seven days a week.",
    features: [
      "Unlimited golf 7 days a week",
      "Up to 10% food discount",
      "Up to 15% drink discount",
      "Dedicated golfers' lounge",
      "Up to 10% event discounts",
      "Direct debit available (11 months)",
      "Discounted buggy hire",
      "Guest sign-in privileges",
    ],
    additional: "Plus £50 Bar Levy and £25 Staffordshire Union Fees",
    popular: true,
  },
  {
    name: "Seven Days Off Peak",
    price: "£965",
    period: "per year",
    description: "Play after 10:00am midweek or after 12:00 noon weekends.",
    features: [
      "Unlimited off-peak golf",
      "Up to 10% food discount",
      "Up to 15% drink discount",
      "Dedicated golfers' lounge",
      "Up to 10% event discounts",
      "Direct debit available (11 months)",
      "Discounted buggy hire",
      "Guest sign-in privileges",
    ],
    additional: "Plus £50 Bar Levy and £25 Staffordshire Union Fees",
    popular: false,
  },
  {
    name: "Five Days",
    price: "£875",
    period: "per year",
    description: "Weekday membership, Monday to Friday.",
    features: [
      "Unlimited weekday golf",
      "Up to 10% food discount",
      "Up to 15% drink discount",
      "Dedicated golfers' lounge",
      "Up to 10% event discounts",
      "Direct debit available (11 months)",
      "Discounted buggy hire",
      "Guest sign-in privileges",
    ],
    additional: "Plus £50 Bar Levy and £25 Staffordshire Union Fees",
    popular: false,
  },
];

const memberBenefits = [
  {
    icon: Users,
    title: "Friendly Community",
    description: "Join a welcoming club with a vibrant social scene and regular competitions.",
  },
  {
    icon: Calendar,
    title: "Year-Round Golf",
    description: "Excellent drainage means more playable days throughout the winter months.",
  },
  {
    icon: Percent,
    title: "Exclusive Discounts",
    description: "Save on food, drinks, events, accommodation, and conference facilities.",
  },
  {
    icon: Award,
    title: "Performance Centre",
    description: "Access to our £1 million facility including Trackman simulator and fitness centre.",
  },
];

export default function MembershipPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center">
        <Image
          src="/assets/existing/play-and-stay.jpg"
          alt="Golf membership at Calderfields"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container-custom">
          <FadeIn>
            <div className="hero-content max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Membership</h1>
              <p className="text-lg md:text-xl text-white/90">
                Join Calderfields and enjoy unlimited golf, exclusive benefits, and a warm welcome from our friendly community.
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
              <p className="text-accent font-medium mb-2">Why Join?</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                Three Things Guaranteed
              </h2>
              <p className="text-charcoal/80 text-lg leading-relaxed mb-8">
                By joining Calderfields you are guaranteed three things: a warm welcome from our 
                current members, a club you can be proud to bring your friends and family to, and 
                a golf course you can play in the winter more often than not.
              </p>
              <p className="text-charcoal/80 leading-relaxed">
                Our membership is the backbone of the establishment and we are very grateful to our 
                loyal regulars. As a company we regularly meet with the committee to ensure we steer 
                the club in the right direction for the benefit of everybody.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Membership Categories */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium mb-2">Membership Options</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                Choose Your Category
              </h2>
              <p className="text-charcoal/70">
                We offer a range of membership categories to suit your lifestyle and playing preferences.
              </p>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-3 gap-8">
            {membershipCategories.map((category, index) => (
              <FadeIn key={category.name} delay={index * 0.1}>
                <div className={`card h-full flex flex-col ${category.popular ? "ring-2 ring-accent" : ""}`}>
                  {category.popular && (
                    <div className="bg-accent text-white text-center py-2 text-sm font-medium">
                      Most Popular
                    </div>
                  )}
                  <div className="p-8 flex-grow">
                    <h3 className="text-2xl font-bold mb-2 text-charcoal">{category.name}</h3>
                    <p className="text-charcoal/70 mb-4">{category.description}</p>
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-primary">{category.price}</span>
                      <span className="text-charcoal/60 ml-2">{category.period}</span>
                    </div>
                    <p className="text-sm text-charcoal/60 mb-6">{category.additional}</p>
                    <ul className="space-y-3">
                      {category.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span className="text-charcoal/80 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-8 pt-0">
                    <a
                      href="mailto:info@calderfieldsgolfclub.co.uk?subject=Membership Enquiry"
                      className={`w-full block text-center py-3 rounded-md font-medium transition-colors ${
                        category.popular
                          ? "bg-accent text-white hover:bg-accent-600"
                          : "bg-primary text-white hover:bg-primary-600"
                      }`}
                    >
                      Enquire Now
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Household Membership */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <p className="text-accent font-medium mb-2">Family Golf</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  Same Household Memberships
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Make golf a family affair with our household membership discounts. Multiple members 
                  from the same address can enjoy significant savings when joining together.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                    <span className="text-2xl font-bold text-primary">Player 1</span>
                    <span className="text-charcoal/70">Full Price</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                    <span className="text-2xl font-bold text-primary">Player 2</span>
                    <span className="text-charcoal/70">25% discount</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                    <span className="text-2xl font-bold text-primary">Player 3</span>
                    <span className="text-charcoal/70">50% discount</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                    <span className="text-2xl font-bold text-primary">Player 4</span>
                    <span className="text-charcoal/70">65% discount</span>
                  </div>
                </div>
                <p className="text-sm text-charcoal/60">
                  Must provide proof of address when joining. All must join at the same time and 
                  highest discount allocated against lowest price category. Direct Debit payment 
                  must come from one bank account. Excludes Flexi Membership.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/golfers-cabins.jpg"
                  alt="Golfers at Calderfields"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Flexi Membership */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="relative h-[400px] rounded-lg overflow-hidden order-2 lg:order-1">
                <Image
                  src="/assets/existing/trackman-simulator.jpg"
                  alt="Trackman simulator at Calderfields"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="order-1 lg:order-2">
                <p className="text-accent font-medium mb-2">Flexible Option</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  Flexi Membership
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Perfect for occasional golfers who want flexibility. For just £350 per year, 
                  receive 100 playing points to use whenever you want to play.
                </p>
                <div className="bg-cream rounded-lg p-6 mb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl font-bold text-primary">£350</span>
                    <span className="text-charcoal/70">per year for 100 points</span>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-charcoal/80">
                      <Check className="w-5 h-5 text-accent" />
                      <span>Use points when you want to play</span>
                    </li>
                    <li className="flex items-center gap-2 text-charcoal/80">
                      <Check className="w-5 h-5 text-accent" />
                      <span>Flexible and easy to use</span>
                    </li>
                    <li className="flex items-center gap-2 text-charcoal/80">
                      <Check className="w-5 h-5 text-accent" />
                      <span>Top up anytime: £100 for 33 points</span>
                    </li>
                  </ul>
                </div>
                <p className="text-sm text-charcoal/60">
                  Must be paid annually. Points matrix shows when you can use your points and 
                  how many points will be deducted from allocation. Plus £50 Bar Tab and £25 
                  Staffordshire Union Fees.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Member Benefits */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium mb-2">Member Benefits</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                More Than Just Golf
              </h2>
              <p className="text-charcoal/70">
                Calderfields membership comes with a host of benefits beyond the course.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {memberBenefits.map((benefit, index) => (
              <FadeIn key={benefit.title} delay={index * 0.1}>
                <div className="text-center p-6 bg-white rounded-lg h-full">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-charcoal">{benefit.title}</h3>
                  <p className="text-charcoal/70 text-sm">{benefit.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Centre */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <p className="text-accent font-medium mb-2">£1 Million Investment</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  Staffordshire Performance Golf Centre
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  One of the latest investments in our ever-growing venue, the Staffordshire Performance 
                  Golf Centre is adjacent to the 1st tee and boasts an array of services to assist every 
                  golfer.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-charcoal/80">Indoor Trackman 4 Simulator room</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-charcoal/80">Golfers' fitness centre</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-charcoal/80">Practice range with Srixon balls</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-charcoal/80">Short game practice greens and bunkers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-charcoal/80">Three under-cover bays and eight outdoor bays</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-charcoal/80">PGA qualified professional coaching</span>
                  </li>
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/golf-buggy-1.jpg"
                  alt="Golf facilities at Calderfields"
                  fill
                  className="object-cover"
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
                Ready to Join?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Contact us today to arrange a visit, discuss membership options, or start your application.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:info@calderfieldsgolfclub.co.uk?subject=Membership Enquiry"
                  className="btn-primary bg-white text-primary hover:bg-cream"
                >
                  Enquire Now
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
