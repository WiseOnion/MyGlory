import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Star, Calendar, Sparkles, Shield, TrendingUp, Users, ArrowRight, Check, Menu, X, Clock, Award } from 'lucide-react';

export default function MyGloryLanding() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      name: "Keisha M.",
      role: "Client",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      text: "MyGlory changed the game! I found the perfect braider in minutes and her work is incredible. No more scrolling through Instagram for hours!",
      rating: 5
    },
    {
      name: "Jasmine W.",
      role: "Professional Stylist",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop",
      text: "As a stylist, this platform has transformed my business. I've doubled my bookings and my calendar stays full. The best investment I've made!",
      rating: 5
    },
    {
      name: "Alicia T.",
      role: "Client",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
      text: "Finally, a platform that understands our hair! Every stylist I've booked has been amazing. I'm never going anywhere else.",
      rating: 5
    }
  ];

  const features = [
    {
      icon: Search,
      title: "Discover Trusted Stylists",
      description: "Browse verified professionals specializing in braids, locs, silk press, color, and more. Real portfolios, real reviews."
    },
    {
      icon: Calendar,
      title: "Book Instantly",
      description: "See real-time availability and book appointments in seconds. No more phone tag or long waits."
    },
    {
      icon: Shield,
      title: "Verified & Trusted",
      description: "Every stylist is vetted and reviewed. Browse portfolios, read testimonials, and book with confidence."
    },
    {
      icon: Sparkles,
      title: "Premium Experience",
      description: "From discovery to checkout, we've designed every detail to make booking beautiful hair effortless."
    }
  ];

  const stats = [
    { number: "10,000+", label: "Happy Clients" },
    { number: "2,500+", label: "Verified Stylists" },
    { number: "50,000+", label: "Appointments Booked" },
    { number: "4.9", label: "Average Rating" }
  ];

  const services = [
    { name: "Braids & Protective Styles", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop" },
    { name: "Silk Press & Natural Hair", image: "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=400&h=300&fit=crop" },
    { name: "Locs & Twists", image: "https://images.unsplash.com/photo-1595475884562-073c30d45670?w=400&h=300&fit=crop" },
    { name: "Color & Installs", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=300&fit=crop" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <img
                src="/assets/images/logo.png"
                alt="MyGlory"
                className="h-10 w-auto"
              />
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">Features</a>
              <a href="#services" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">Services</a>
              <a href="#for-stylists" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">For Stylists</a>
              <button
                onClick={() => navigate('/dashboard')}
                className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate('/login')}
                className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('/login')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
              >
                Get Started
              </button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 pt-2 pb-4 space-y-3">
              <a href="#features" className="block py-2 text-gray-700 hover:text-purple-600 font-medium">Features</a>
              <a href="#services" className="block py-2 text-gray-700 hover:text-purple-600 font-medium">Services</a>
              <a href="#for-stylists" className="block py-2 text-gray-700 hover:text-purple-600 font-medium">For Stylists</a>
              <button
                onClick={() => {
                  navigate('/dashboard');
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left py-2 text-gray-700 hover:text-purple-600 font-medium"
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  navigate('/login');
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left py-2 text-gray-700 hover:text-purple-600 font-medium"
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  navigate('/login');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-white -z-10"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-semibold">Trusted by 10,000+ clients</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Your Hair,
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Your Glory</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Discover and book the best Black hair stylists near you. Real portfolios, verified professionals, instant booking.
              </p>

              {/* Search Bar */}
              <div className="bg-white rounded-2xl shadow-2xl p-3 mb-8 max-w-2xl mx-auto lg:mx-0">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-4">
                    <Search className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Braids, silk press, locs..."
                      className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400"
                    />
                  </div>
                  <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-4 sm:w-48">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Location"
                      className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400"
                    />
                  </div>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
                  >
                    Search
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://images.unsplash.com/photo-${['1494790108377-be9c29b29330', '1531123897727-8f129e1688ce', '1580489944761-15a19d654956', '1573496359142-b8d87734a5a2'][i-1]}?w=100&h=100&fit=crop`}
                      alt={`User ${i}`}
                      className="w-12 h-12 rounded-full border-4 border-white object-cover"
                    />
                  ))}
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">Rated 4.9/5 by thousands</p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative lg:block hidden">
              <div className="relative z-10">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <img
                      src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=500&fit=crop"
                      alt="Hairstyle 1"
                      className="rounded-2xl shadow-xl w-full h-64 object-cover transform hover:scale-105 transition-transform duration-300"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1595475884562-073c30d45670?w=400&h=300&fit=crop"
                      alt="Hairstyle 2"
                      className="rounded-2xl shadow-xl w-full h-48 object-cover transform hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="space-y-4 pt-8">
                    <img
                      src="https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=400&h=300&fit=crop"
                      alt="Hairstyle 3"
                      className="rounded-2xl shadow-xl w-full h-48 object-cover transform hover:scale-105 transition-transform duration-300"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=500&fit=crop"
                      alt="Hairstyle 4"
                      className="rounded-2xl shadow-xl w-full h-64 object-cover transform hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-purple-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose MyGlory?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We've built the ultimate platform for discovering and booking Black hair care professionals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="group">
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              All Your Favorite Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From protective styles to color, find specialists for every hair need.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                    <div className="flex items-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-sm">Explore stylists</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Loved by Clients & Stylists
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands who've found their perfect match
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 lg:p-12 shadow-xl">
              <div className="flex flex-col items-center text-center">
                <img
                  src={testimonials[activeTestimonial].image}
                  alt={testimonials[activeTestimonial].name}
                  className="w-20 h-20 rounded-full object-cover mb-6 border-4 border-white shadow-lg"
                />
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-2xl text-gray-800 mb-6 leading-relaxed italic">
                  "{testimonials[activeTestimonial].text}"
                </p>
                <h4 className="text-xl font-bold text-gray-900">{testimonials[activeTestimonial].name}</h4>
                <p className="text-purple-600 font-medium">{testimonials[activeTestimonial].role}</p>
              </div>
            </div>

            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-3 rounded-full transition-all ${
                    i === activeTestimonial ? 'w-12 bg-purple-600' : 'w-3 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* For Stylists Section */}
      <div id="for-stylists" className="py-24 bg-gradient-to-br from-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Are You a Stylist?
              </h2>
              <p className="text-xl text-purple-100 mb-8 leading-relaxed">
                Join MyGlory Pro and grow your business with powerful tools designed for hair professionals.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  'Get discovered by thousands of clients in your area',
                  'Manage bookings, payments, and your calendar in one place',
                  'Showcase your portfolio and build your brand',
                  'Keep 95% of every booking - lowest fees in the industry'
                ].map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="bg-white rounded-full p-1 mt-1">
                      <Check className="w-4 h-4 text-purple-600" />
                    </div>
                    <p className="text-lg text-purple-50">{benefit}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate('/login')}
                className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all"
              >
                Join as a Stylist
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
                  <TrendingUp className="w-10 h-10 mb-4" />
                  <div className="text-3xl font-bold mb-2">2.5x</div>
                  <p className="text-purple-100">Average booking increase</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
                  <Users className="w-10 h-10 mb-4" />
                  <div className="text-3xl font-bold mb-2">10K+</div>
                  <p className="text-purple-100">New clients monthly</p>
                </div>
              </div>
              <div className="space-y-6 pt-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
                  <Clock className="w-10 h-10 mb-4" />
                  <div className="text-3xl font-bold mb-2">5 hrs</div>
                  <p className="text-purple-100">Saved per week</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
                  <Award className="w-10 h-10 mb-4" />
                  <div className="text-3xl font-bold mb-2">95%</div>
                  <p className="text-purple-100">You keep of earnings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Ready to Find Your Perfect Stylist?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Join thousands of happy clients who've discovered their hair haven.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-5 rounded-full font-bold text-xl hover:shadow-2xl transform hover:scale-105 transition-all"
          >
            Get Started Free
          </button>
          <p className="text-gray-500 mt-6">No credit card required • Free to browse</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                MyGlory
              </h3>
              <p className="text-gray-400">
                Connecting beautiful hair with talented stylists.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Clients</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => navigate('/dashboard')} className="hover:text-purple-400 transition-colors text-left">Find Stylists</button></li>
                <li><button onClick={() => alert('How it works feature coming soon!')} className="hover:text-purple-400 transition-colors text-left">How It Works</button></li>
                <li><button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-purple-400 transition-colors text-left">Services</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Stylists</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => navigate('/login')} className="hover:text-purple-400 transition-colors text-left">Join MyGlory Pro</button></li>
                <li><button onClick={() => alert('Pricing information coming soon!')} className="hover:text-purple-400 transition-colors text-left">Pricing</button></li>
                <li><button onClick={() => alert('Resources section coming soon!')} className="hover:text-purple-400 transition-colors text-left">Resources</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => alert('About Us section coming soon!')} className="hover:text-purple-400 transition-colors text-left">About Us</button></li>
                <li><button onClick={() => alert('Contact information coming soon!')} className="hover:text-purple-400 transition-colors text-left">Contact</button></li>
                <li><button onClick={() => alert('Privacy policy coming soon!')} className="hover:text-purple-400 transition-colors text-left">Privacy</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MyGlory. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}