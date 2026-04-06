import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { Waves, TreePine, Flag, ArrowRight } from "lucide-react";
import Link from "next/link";

const courseFeatures = [
  {
    icon: Flag,
    title: "18 Championship Holes",
    description: "A true test of golf with varied hole designs and strategic challenges throughout.",
  },
  {
    icon: Waves,
    title: "Water Hazards",
    description: "Five holes feature water hazards, including the signature 8th with its lake carry.",
  },
  {
    icon: TreePine,
    title: "Mature Parkland",
    description: "Tree-lined fairways and established woodland create a beautiful, natural setting.",
  },
];

const holeData = [
  { hole: 1, par: 4, yards: 392, si: 10 },
  { hole: 2, par: 4, yards: 356, si: 14 },
  { hole: 3, par: 3, yards: 178, si: 16 },
  { hole: 4, par: 5, yards: 512, si: 4 },
  { hole: 5, par: 4, yards: 401, si: 8 },
  { hole: 6, par: 4, yards: 382, si: 12 },
  { hole: 7, par: 3, yards: 165, si: 18 },
  { hole: 8, par: 4, yards: 376, si: 2 },
  { hole: 9, par: 4, yards: 408, si: 6 },
  { hole: 10, par: 4, yards: 371, si: 11 },
  { hole: 11, par: 4, yards: 389, si: 7 },
  { hole: 12, par: 3, yards: 182, si: 17 },
  { hole: 13, par: 5, yards: 498, si: 3 },
  { hole: 14, par: 4, yards: 364, si: 13 },
  { hole: 15, par: 4, yards: 395, si: 9 },
  { hole: 16, par: 3, yards: 171, si: 15 },
  { hole: 17, par: 4, yards: 378, si: 5 },
  { hole: 18, par: 5, yards: 484, si: 1 },
];

export default function CoursePage() {
  const frontNine = holeData.slice(0, 9);
  const backNine = holeData.slice(9, 18);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center">
        <Image
          src="/assets/existing/first-tee-fountain.jpg"
          alt="First tee at Calderfields Golf Club"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container-custom">
          <FadeIn>
            <div className="hero-content max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">The Course</h1>
              <p className="text-lg md:text-xl text-white/90">
                A challenging 18-hole parkland course set in over 200 acres of beautiful West Midlands countryside.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Course Stats */}
      <section className="bg-primary py-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <FadeIn>
              <div>
                <span className="text-4xl md:text-5xl font-bold font-heading">6,238</span>
                <p className="text-white/80 mt-1">Yards</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div>
                <span className="text-4xl md:text-5xl font-bold font-heading">72</span>
                <p className="text-white/80 mt-1">Par</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div>
                <span className="text-4xl md:text-5xl font-bold font-heading">71.8</span>
                <p className="text-white/80 mt-1">SSS</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div>
                <span className="text-4xl md:text-5xl font-bold font-heading">132</span>
                <p className="text-white/80 mt-1">Slope</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Course Description */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <p className="text-accent font-medium mb-2">Challenging & Beautiful</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  A True Test of Golf
                </h2>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  From the first tee, Calderfields will question and test your golfing skills. 
                  Each hole presents its own unique challenge, demanding accuracy from the tee 
                  and precision on the greens. Long undulating greens and water hazards on no 
                  fewer than five holes characterise this mature parkland layout.
                </p>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Despite being located just minutes from the M6 motorway, the course enjoys a 
                  surprising countryside feel, with mature trees, abundant wildlife, and well-maintained 
                  fairways that reward strategic play.
                </p>
                <p className="text-charcoal/80 leading-relaxed">
                  Our course is playable year-round, with excellent drainage ensuring minimal 
                  disruption during the winter months. Whether you are a single-figure handicapper 
                  or a weekend golfer, Calderfields offers a fair but challenging test.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/buggy-on-course.jpg"
                  alt="Golf buggy on Calderfields course"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-medium mb-2">Course Features</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                What Makes Us Special
              </h2>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {courseFeatures.map((feature, index) => (
              <FadeIn key={feature.title} delay={index * 0.1}>
                <div className="text-center p-8 bg-cream rounded-lg">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-charcoal">{feature.title}</h3>
                  <p className="text-charcoal/70">{feature.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Hole */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <Image
                  src="/assets/existing/fountain-feature.jpg"
                  alt="Water feature at Calderfields"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div>
                <p className="text-accent font-medium mb-2">Signature Hole</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal">
                  The 8th Hole
                </h2>
                <div className="flex gap-6 mb-6">
                  <div className="text-center">
                    <span className="text-3xl font-bold text-primary">376</span>
                    <p className="text-sm text-charcoal/70">Yards</p>
                  </div>
                  <div className="text-center">
                    <span className="text-3xl font-bold text-primary">4</span>
                    <p className="text-sm text-charcoal/70">Par</p>
                  </div>
                  <div className="text-center">
                    <span className="text-3xl font-bold text-primary">2</span>
                    <p className="text-sm text-charcoal/70">SI</p>
                  </div>
                </div>
                <p className="text-charcoal/80 mb-6 leading-relaxed">
                  Our signature hole is just 376 yards, but do not let the distance fool you. 
                  You will need to carry a small pool from the tee, and your approach shot must 
                  cross the main lake to find the green. A long, straight drive is essential 
                  if you hope to make par on this stunning and challenging hole.
                </p>
                <p className="text-charcoal/80 leading-relaxed">
                  The 8th encapsulates everything that makes Calderfields special: natural beauty, 
                  strategic design, and a fair but demanding test of your abilities.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Scorecard */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-accent font-medium mb-2">Course Guide</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                Scorecard
              </h2>
              <p className="text-charcoal/70">
                Hole-by-hole breakdown of our championship course.
              </p>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Front Nine */}
            <FadeIn>
              <div className="bg-cream rounded-lg overflow-hidden">
                <div className="bg-primary text-white p-4">
                  <h3 className="text-xl font-bold">Front Nine</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-primary/10">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-charcoal">Hole</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-charcoal">Par</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-charcoal">Yards</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-charcoal">SI</th>
                      </tr>
                    </thead>
                    <tbody>
                      {frontNine.map((hole) => (
                        <tr key={hole.hole} className="border-b border-gray-200 last:border-0">
                          <td className="px-4 py-3 font-medium text-charcoal">{hole.hole}</td>
                          <td className="px-4 py-3 text-center text-charcoal/80">{hole.par}</td>
                          <td className="px-4 py-3 text-center text-charcoal/80">{hole.yards}</td>
                          <td className="px-4 py-3 text-center text-charcoal/80">{hole.si}</td>
                        </tr>
                      ))}
                      <tr className="bg-primary/5 font-semibold">
                        <td className="px-4 py-3 text-charcoal">Out</td>
                        <td className="px-4 py-3 text-center text-charcoal">36</td>
                        <td className="px-4 py-3 text-center text-charcoal">3,145</td>
                        <td className="px-4 py-3 text-center text-charcoal">-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </FadeIn>

            {/* Back Nine */}
            <FadeIn delay={0.1}>
              <div className="bg-cream rounded-lg overflow-hidden">
                <div className="bg-primary text-white p-4">
                  <h3 className="text-xl font-bold">Back Nine</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-primary/10">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-charcoal">Hole</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-charcoal">Par</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-charcoal">Yards</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-charcoal">SI</th>
                      </tr>
                    </thead>
                    <tbody>
                      {backNine.map((hole) => (
                        <tr key={hole.hole} className="border-b border-gray-200 last:border-0">
                          <td className="px-4 py-3 font-medium text-charcoal">{hole.hole}</td>
                          <td className="px-4 py-3 text-center text-charcoal/80">{hole.par}</td>
                          <td className="px-4 py-3 text-center text-charcoal/80">{hole.yards}</td>
                          <td className="px-4 py-3 text-center text-charcoal/80">{hole.si}</td>
                        </tr>
                      ))}
                      <tr className="bg-primary/5 font-semibold">
                        <td className="px-4 py-3 text-charcoal">In</td>
                        <td className="px-4 py-3 text-center text-charcoal">36</td>
                        <td className="px-4 py-3 text-center text-charcoal">3,093</td>
                        <td className="px-4 py-3 text-center text-charcoal">-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2}>
            <div className="mt-8 text-center">
              <div className="inline-flex gap-8 bg-cream rounded-lg px-8 py-4">
                <div className="text-center">
                  <span className="text-2xl font-bold text-primary">72</span>
                  <p className="text-sm text-charcoal/70">Total Par</p>
                </div>
                <div className="text-center">
                  <span className="text-2xl font-bold text-primary">6,238</span>
                  <p className="text-sm text-charcoal/70">Total Yards</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center hero-content">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Play?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Book your tee time online or contact us to arrange your visit to Calderfields.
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
                <Link href="/visit" className="btn-secondary">
                  Visitor Information
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
