"use client";

import { useState } from "react";
import {
  Shield,
  Camera,
  Users,
  Building,
  Home,
  Star,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Eye,
  Clock,
  Award,
  Menu,
  X,
} from "lucide-react";

// Import images for personnel section
import guard1 from "/images/2.png";
import guard2 from "/images/3.png";
import guard3 from "/images/4.png";
import guard4 from "/images/5.png";
import guard5 from "/images/6.png";
import guard6 from "/images/7.png";

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "",
    message: "",
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Modern Navigation */}
      <nav className="bg-white/95 backdrop-blur-md shadow-sm fixed w-full top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-slate-900 to-slate-700 mr-3">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl text-slate-900 tracking-tight">
                  Superior Security
                </span>
                <div className="text-xs text-slate-500 font-medium">Ltd</div>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              {["Home", "Personnel", "CCTV", "Services", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-slate-600 hover:text-slate-900 font-medium transition-colors duration-200 relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all duration-200 group-hover:w-full"></span>
                  </a>
                ),
              )}
              <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105">
                Get Quote
              </button>
            </div>

            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col space-y-4">
                {["Home", "Personnel", "CCTV", "Services", "Contact"].map(
                  (item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      className="text-slate-600 hover:text-slate-900 font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item}
                    </a>
                  ),
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Modern Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: "20px 20px",
            }}
          ></div>
        </div>

        <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
          <div className="mb-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-6">
              <Shield className="h-4 w-4 mr-2" />
              Professional Security Solutions
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">
            Your Safety,
            <span className="block bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Our Priority
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-12 text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Professional security personnel and advanced surveillance solutions
            protecting what matters most to you.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Request Quote
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="border-2 border-white/30 hover:bg-white hover:text-slate-900 backdrop-blur-sm font-semibold py-4 px-8 rounded-xl transition-all duration-300"
            >
              Learn More
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Modern Personnel Section */}
      <section id="personnel" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-sm font-medium mb-6">
              <Users className="h-4 w-4 mr-2" />
              Our Team
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Trained & Trusted Security
              <span className="block text-amber-500">Professionals</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Our guards are professionally trained to provide top-level
              security. We pride ourselves on discipline, vigilance, and
              dedication to client safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                image: guard1,
                name: "Senior Security Officer",
                role: "Corporate & Residential Security",
                experience: "8+ years",
                
              },
              {
                name: "Surveillance Specialist",
                role: "CCTV & Monitoring Expert",
                experience: "6+ years",
                image: guard2,
              },
              {
                name: "Security Team Lead",
                role: "Operations & Coordination",
                experience: "10+ years",
                image: guard3,
              },
              {
                name: "Residential Security Guard",
                role: "Home & Property Protection",
                experience: "5+ years",
                image: guard4,
              },
              {
                name: "Event Security Manager",
                role: "Events & Crowd Control",
                experience: "7+ years",
                image: guard5,
              },
              {
                name: "VIP Protection Officer",
                role: "Executive & Personal Security",
                experience: "9+ years",
                image: guard6,
              },
            ].map((guard, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-100"
              >
                <div className="relative h-64 bg-gradient-to-br from-slate-900 to-slate-700 overflow-hidden">
                  <img
                    src={guard.image}
                    alt={guard.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {guard.experience}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-slate-900 mb-2">
                    {guard.name}
                  </h3>
                  <p className="text-amber-600 font-medium mb-3">
                    {guard.role}
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    Trained security professional with years of experience in
                    protecting clients and property.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern CCTV & Surveillance Section */}
      <section id="cctv" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-6">
                <Camera className="h-4 w-4 mr-2" />
                Surveillance Technology
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                CCTV & Surveillance
                <span className="block text-amber-500">Solutions</span>
              </h2>

              <p className="text-xl text-slate-600 mb-12 leading-relaxed">
                Advanced surveillance technology with professional installation,
                maintenance, and remote monitoring services.
              </p>

              <div className="space-y-8">
                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-amber-200 transition-colors duration-200">
                    <Eye className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-900 mb-2">
                      24/7 Monitoring
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      Round-the-clock surveillance with trained operators
                      monitoring your premises for complete peace of mind.
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-amber-200 transition-colors duration-200">
                    <Clock className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-900 mb-2">
                      Smart Alerts
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      Instant notifications and automated alerts when motion is
                      detected in restricted or monitored areas.
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-amber-200 transition-colors duration-200">
                    <Shield className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-900 mb-2">
                      Cloud Storage
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      Secure cloud storage for all footage with easy access,
                      backup, and long-term retention capabilities.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-slate-900 to-slate-700 rounded-3xl p-12 flex items-center justify-center h-[500px] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10"></div>
                <Camera className="h-40 w-40 text-white relative z-10" />
                <div className="absolute top-6 right-6 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <div className="absolute bottom-6 left-6 text-white text-sm font-medium">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                    RECORDING
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-sm font-medium mb-6">
              <Building className="h-4 w-4 mr-2" />
              Our Services
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Corporate & Residential
              <span className="block text-amber-500">Security Solutions</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive security services tailored to protect your business,
              home, and special events with professional excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building,
                title: "Corporate Guards",
                description:
                  "Professional security for offices, warehouses, and commercial properties with 24/7 coverage.",
              },
              {
                icon: Home,
                title: "Residential Security",
                description:
                  "Protecting homes and families with dedicated residential guards and personalized service.",
              },
              {
                icon: Users,
                title: "Event Security",
                description:
                  "Comprehensive security solutions for events, conferences, and gatherings of all sizes.",
              },
              {
                icon: Shield,
                title: "VIP Protection",
                description:
                  "Personal protection services for high-profile individuals and executive security.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-slate-100 hover:border-amber-200"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center mb-6 group-hover:from-amber-200 group-hover:to-orange-200 transition-colors duration-300">
                  <service.icon className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-xl text-slate-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Why Choose Us Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-6">
              <Star className="h-4 w-4 mr-2" />
              Why Choose Us
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Trusted Security
              <span className="block text-amber-400">Excellence</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Years of experience and commitment to excellence make us the
              preferred choice for security services in Nairobi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Licensed & Trained Guards",
                description:
                  "All our security personnel are properly licensed and undergo rigorous training programs.",
              },
              {
                icon: Clock,
                title: "24/7 Monitoring & Response",
                description:
                  "Round-the-clock monitoring with rapid response capabilities for immediate assistance.",
              },
              {
                icon: Star,
                title: "Affordable Packages",
                description:
                  "Competitive pricing with flexible packages designed to suit your specific budget.",
              },
              {
                icon: Camera,
                title: "Modern Technology",
                description:
                  "State-of-the-art surveillance and security technology for maximum protection.",
              },
              {
                icon: Shield,
                title: "Professional Conduct",
                description:
                  "Uniformed guards maintaining the highest standards of professionalism and integrity.",
              },
              {
                icon: Users,
                title: "Experienced Team",
                description:
                  "Years of experience in providing top-quality security services across various sectors.",
              },
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-500/30 transition-colors duration-300">
                  <feature.icon className="h-8 w-8 text-amber-400" />
                </div>
                <h3 className="font-bold text-xl mb-4 text-white">
                  {feature.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Contact Section */}
      <section id="contact" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-6">
              <Phone className="h-4 w-4 mr-2" />
              Get In Touch
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Contact Us &
              <span className="block text-amber-500">Get a Quote</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Ready to secure your property? Contact us for a personalized
              security solution tailored to your specific needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Modern Contact Form */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">
                Request a Quote
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Service Type
                  </label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="guards">Security Guards</option>
                    <option value="cctv">CCTV Installation</option>
                    <option value="alarm">Alarm Response</option>
                    <option value="corporate">Corporate Security</option>
                    <option value="residential">Residential Security</option>
                    <option value="event">Event Security</option>
                    <option value="vip">VIP Protection</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200"
                    placeholder="Tell us about your security needs..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Send Quote Request
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-8">
                  Contact Information
                </h3>

                <div className="space-y-6">
                  {[
                    {
                      icon: MapPin,
                      title: "Address",
                      content: "Garden Estate Road\nNairobi, Kenya",
                    },
                    {
                      icon: Phone,
                      title: "Phone Number",
                      content: "+254 703 183 997",
                    },
                    {
                      icon: Mail,
                      title: "Email",
                      content: "Info@SuperiorSecurity.co.ke",
                    },
                  ].map((contact, index) => (
                    <div key={index} className="flex items-start group">
                      <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mr-4 group-hover:bg-amber-200 transition-colors duration-200">
                        <contact.icon className="h-6 w-6 text-amber-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-2">
                          {contact.title}
                        </h4>
                        <p className="text-slate-600 whitespace-pre-line">
                          {contact.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white">
                <h4 className="font-bold text-xl mb-4 flex items-center">
                  <Clock className="h-6 w-6 mr-2 text-amber-400" />
                  24/7 Emergency Response
                </h4>
                <p className="mb-4 text-slate-300">
                  For immediate security assistance, call our emergency hotline:
                </p>
                <p className="text-3xl font-bold text-amber-400">
                  +254 703 183 997
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center mb-6">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 mr-3">
                  <Shield className="h-7 w-7 text-white" />
                </div>
                <div>
                  <span className="font-bold text-xl tracking-tight">
                    Superior Security
                  </span>
                  <div className="text-xs text-slate-400 font-medium">Ltd</div>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed max-w-md">
                Professional security services in Nairobi, Kenya. Your safety is
                our priority, and your trust is our foundation.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Services</h4>
              <ul className="space-y-3 text-slate-300">
                {[
                  "Security Guards",
                  "CCTV Installation",
                  "Corporate Security",
                  "Residential Security",
                  "Event Security",
                  "VIP Protection",
                ].map((service, index) => (
                  <li
                    key={index}
                    className="hover:text-amber-400 transition-colors duration-200 cursor-pointer"
                  >
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Contact</h4>
              <div className="space-y-3 text-slate-300">
                <p>Garden Estate Road</p>
                <p>Nairobi, Kenya</p>
                <p className="hover:text-amber-400 transition-colors duration-200">
                  +254 703 183 997
                </p>
                <p className="hover:text-amber-400 transition-colors duration-200">
                  Info@SuperiorSecurity.co.ke
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              &copy; 2024 Superior Security Ltd. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-slate-400 hover:text-amber-400 transition-colors duration-200 text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-amber-400 transition-colors duration-200 text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');
        
        html {
          scroll-behavior: smooth;
        }
        
        .font-poppins {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>
    </div>
  );
}
