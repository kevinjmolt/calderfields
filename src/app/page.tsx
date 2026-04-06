"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";
import { ArrowRight, Calendar, MapPin, Users, Award } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center">
        <Image
          src="/assets/existing/course-aerial-view.jpg"
          alt="Calderfields Golf Course aerial view"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 container-custom">
          <div className="max-w-3xl hero-content">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/90 text-lg md:text-xl mb-4 font-medium"
            >
              Established 1983
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
            >
              Calderfields Golf<br />& Country Club
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg md:text-xl text-white/90 mb-8 max-w-xl"
            >
              An exceptional 18-hole parkland course in the heart of the West Midlands, 
              offering luxury accommodation, fine dining, and outstanding facilities.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/visit" className="btn-primary">
                Plan Your Visit
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link href="/membership" className="btn-secondary">
                Join the Club
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-white/80 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <FadeIn delay={0}>
              <div className="flex flex-col items-center">
                <Calendar className="w-8 h-8 mb-2 text-accent" />
                <span className="text-3xl md:text-4xl font-bold font-heading">1983</span>
                <span className="text-white/80 text-sm">Established</span>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="flex flex-col items-center">
                <Award className="w-8 h-8 mb-2 text-accent" />
                <span className="text-3xl md:text-4xl font-bold font-heading">72</span>
                <span className="text-white/80 text-sm">Par Course</span>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 mb-2 text-accent" />
                <span className="text-3xl md:text-4xl font-bold font-heading">6,238</span>
                <span className="text-white/80 text-sm">Yards</span>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="flex flex-col items-center">
                <Users className="w-8 h-8 mb-2 text-accent" />
                <span className="text-3xl md:text-4xl font-bold font-heading">20</span>
                <span className="text-white/80 text-sm">Log Cabins</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/first-tee-fountain.jpg"
                  alt="First tee at Calderfields with fountain"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div>
                <p className="text-accent font-medium mb-2">Welcome to Calderfields</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  More Than Just a Golf Club
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Nestled in over 200 acres of beautiful parkland, Calderfields Golf & Country Club 
                  offers a unique blend of challenging golf, luxury accommodation, and exceptional 
                  hospitality. Our mature 18-hole course features long undulating greens and water 
                  hazards on five holes, providing a true test for golfers of all abilities.
                </p>
                <p className="text-charcoal/80 mb-8 leading-relaxed">
                  Whether you are seeking a membership that offers year-round golf, planning a 
                  society day with colleagues, or looking for the perfect venue for your wedding 
                  or conference, Calderfields delivers an experience that exceeds expectations.
                </p>
                <Link href="/course" className="btn-outline">
                  Explore the Course
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium mb-2">Our Facilities</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                Everything You Need
              </h2>
              <p className="text-charcoal/70">
                From championship golf to luxury accommodation, fine dining to conference facilities, 
                Calderfields is your complete destination.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Golf */}
            <FadeIn delay={0}>
              <Link href="/course" className="card group block">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src="/assets/existing/course-bunker.jpg"
                    alt="Golf course at Calderfields"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-charcoal group-hover:text-primary transition-colors">
                    Championship Golf
                  </h3>
                  <p className="text-charcoal/70 text-sm">
                    18-hole parkland course with challenging water hazards and mature fairways. 
                    Par 72, 6,238 yards.
                  </p>
                </div>
              </Link>
            </FadeIn>

            {/* Accommodation */}
            <FadeIn delay={0.1}>
              <Link href="/accommodation" className="card group block">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src="/assets/existing/cabins-night.jpg"
                    alt="Log cabins at Calderfields"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-charcoal group-hover:text-primary transition-colors">
                    Luxury Log Cabins
                  </h3>
                  <p className="text-charcoal/70 text-sm">
                    20 modern log cabins overlooking the 18th fairway. Perfect for golf breaks, 
                    weddings, or a peaceful retreat.
                  </p>
                </div>
              </Link>
            </FadeIn>

            {/* Clubhouse */}
            <FadeIn delay={0.2}>
              <Link href="/clubhouse" className="card group block">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src="/assets/existing/lakeview-restaurant.jpg"
                    alt="Lakeview Restaurant"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-charcoal group-hover:text-primary transition-colors">
                    Fine Dining
                  </h3>
                  <p className="text-charcoal/70 text-sm">
                    Lakeview Restaurant and Alan's Sports Lounge offer exceptional cuisine 
                    with stunning golf course views.
                  </p>
                </div>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="relative py-24">
        <Image
          src="/assets/existing/autumn-morning.jpg"
          alt="Autumn morning at Calderfields"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/80" />
        
        <div className="relative z-10 container-custom">
          <div className="max-w-3xl mx-auto text-center hero-content">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Join the Calderfields Family
              </h2>
              <p className="text-lg text-white/90 mb-8">
                Experience unlimited golf, exclusive member benefits, and a warm welcome from 
                our friendly community. Memberships from £875 per year.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/membership" className="btn-primary bg-white text-primary hover:bg-cream">
                  View Membership Options
                </Link>
                <a 
                  href="https://www.brsgolf.com/calderfields" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Book a Round
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <p className="text-accent font-medium mb-2">Find Us</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  Perfectly Located
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Situated just minutes from Junction 10 of the M6 and Walsall train station, 
                  Calderfields is easily accessible from Birmingham, the Black Country, and beyond. 
                  Despite our convenient location, you will enjoy a surprising countryside feel 
                  with mature parkland and abundant wildlife.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-charcoal/80">
                    <MapPin className="w-5 h-5 text-accent" />
                    <span>5 minutes from M6 Junction 10</span>
                  </li>
                  <li className="flex items-center gap-3 text-charcoal/80">
                    <MapPin className="w-5 h-5 text-accent" />
                    <span>Under 1 hour from Birmingham Airport</span>
                  </li>
                  <li className="flex items-center gap-3 text-charcoal/80">
                    <MapPin className="w-5 h-5 text-accent" />
                    <span>Close to Walsall town centre</span>
                  </li>
                </ul>
                <Link href="/visit" className="btn-outline">
                  Get Directions
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative h-[400px] rounded-lg overflow-hidden">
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
    </>
  );
}
