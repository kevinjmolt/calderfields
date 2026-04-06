import FadeIn from "@/components/ui/FadeIn";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    title: "Address",
    content: [
      "Calderfields Golf & Country Club",
      "Aldridge Road",
      "Walsall",
      "West Midlands",
      "WS4 2JS",
    ],
    link: "https://maps.google.com/?q=Calderfields+Golf+Club+Aldridge+Road+Walsall+WS4+2JS",
  },
  {
    icon: Phone,
    title: "Phone",
    content: ["01922 632243"],
    link: "tel:01922632243",
  },
  {
    icon: Mail,
    title: "Email",
    content: ["info@calderfieldsgolfclub.co.uk"],
    link: "mailto:info@calderfieldsgolfclub.co.uk",
  },
  {
    icon: Clock,
    title: "Opening Hours",
    content: [
      "Spring: 07:00 - 20:00",
      "Summer: 07:00 - 22:00",
      "Autumn: 07:30 - 20:00",
      "Winter: 08:00 - 19:00",
    ],
  },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/Calderfields/", text: "f" },
  { label: "Instagram", href: "https://www.instagram.com/calderfields_golf_club/", text: "IG" },
  { label: "Twitter", href: "https://twitter.com/CalderfieldsGCC", text: "X" },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-20 md:py-28">
        <div className="container-custom">
          <FadeIn>
            <div className="hero-content text-center max-w-2xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
              <p className="text-lg md:text-xl text-white/90">
                We'd love to hear from you. Get in touch for bookings, enquiries, or any questions about Calderfields.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <FadeIn>
              <div>
                <p className="text-accent font-medium mb-2">Get in Touch</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-charcoal">
                  How to Reach Us
                </h2>
                
                <div className="space-y-6">
                  {contactDetails.map((detail) => (
                    <div key={detail.title} className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <detail.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-charcoal mb-1">{detail.title}</h3>
                        {detail.link ? (
                          <a 
                            href={detail.link}
                            target={detail.link.startsWith("http") ? "_blank" : undefined}
                            rel={detail.link.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-charcoal/70 hover:text-primary transition-colors"
                          >
                            {detail.content.map((line, i) => (
                              <span key={i} className="block">{line}</span>
                            ))}
                          </a>
                        ) : (
                          <div className="text-charcoal/70">
                            {detail.content.map((line, i) => (
                              <span key={i} className="block">{line}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="mt-10">
                  <h3 className="font-bold text-charcoal mb-4">Follow Us</h3>
                  <div className="flex gap-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white hover:bg-accent transition-colors font-bold"
                        aria-label={social.label}
                      >
                        {social.text}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Contact Form */}
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <h3 className="text-2xl font-bold mb-6 text-charcoal">Send Us a Message</h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-charcoal mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Your first name"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-charcoal mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Your last name"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Your phone number"
                    />
                  </div>
                  <div>
                    <label htmlFor="enquiry" className="block text-sm font-medium text-charcoal mb-2">
                      Enquiry Type
                    </label>
                    <select
                      id="enquiry"
                      name="enquiry"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">Select an option</option>
                      <option value="membership">Membership Enquiry</option>
                      <option value="society">Society Booking</option>
                      <option value="wedding">Wedding Enquiry</option>
                      <option value="conference">Conference/Events</option>
                      <option value="hotel">Hotel Booking</option>
                      <option value="general">General Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full btn-primary py-4"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px] md:h-[500px]">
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
      </section>

      {/* Quick Links */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-accent font-medium mb-2">Quick Actions</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-charcoal">
                Book Online
              </h2>
              <p className="text-charcoal/70">
                For tee times and hotel reservations, please use our online booking systems.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <FadeIn delay={0}>
              <a
                href="https://www.brsgolf.com/calderfields"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-cream rounded-lg p-8 text-center hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold mb-2 text-charcoal">Book a Tee Time</h3>
                <p className="text-charcoal/70 mb-4">
                  Reserve your round of golf online through our BRS Golf system.
                </p>
                <span className="text-primary font-medium">Book Now &rarr;</span>
              </a>
            </FadeIn>
            <FadeIn delay={0.1}>
              <a
                href="https://emea.littlehotelier.com/properties/calderfieldsgolfandcountryclub"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-cream rounded-lg p-8 text-center hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold mb-2 text-charcoal">Book Accommodation</h3>
                <p className="text-charcoal/70 mb-4">
                  Reserve one of our luxury log cabins for your stay.
                </p>
                <span className="text-primary font-medium">Book Now &rarr;</span>
              </a>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
