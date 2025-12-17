import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import {
  TrendingUp,
  Users,
  BarChart3,
  Globe2,
  Target,
  Briefcase,
  Phone,
  Mail,
  MapPin,
  Award,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Star,
  Linkedin,
  Twitter,
  Facebook,
  Play
} from 'lucide-react';

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: BarChart3,
      title: 'Market Research',
      description: 'In-depth market analysis and consumer insights to drive informed business decisions and identify growth opportunities.',
      features: ['Market Sizing', 'Consumer Insights', 'Competitive Analysis']
    },
    {
      icon: TrendingUp,
      title: 'Growth Strategy',
      description: 'Strategic planning to overcome challenges and achieve sustainable expansion with measurable outcomes.',
      features: ['Strategic Planning', 'SOP Development', 'Financial Modeling']
    },
    {
      icon: Briefcase,
      title: 'Mergers & Acquisitions',
      description: 'Expert guidance through due diligence, valuation, and deal advisory for strategic transactions.',
      features: ['Due Diligence', 'Valuation', 'Deal Advisory']
    },
    {
      icon: Globe2,
      title: 'Internationalization',
      description: 'Designing strategies for products and services to expand across multiple countries seamlessly.',
      features: ['Market Entry', 'Global Strategy', 'Partnerships']
    }
  ];

  const stats = [
    { value: '300+', label: 'Projects Delivered' },
    { value: '30+', label: 'Countries Served' },
    { value: '10+', label: 'Years Experience' },
    { value: '100+', label: 'Happy Clients' }
  ];

  const testimonials = [
    {
      quote: "MARC brings a unique blend of big 4 exposure with a local lineage. That gives them a unique perspective and insight to add value to corporates.",
      author: "Deepak Tripathi",
      position: "President, Tulip Diagnostics Pvt. Ltd.",
      rating: 4.5
    },
    {
      quote: "We were immensely satisfied with the attention to detailing. The team was highly sensitive to our needs, very flexible and result oriented.",
      author: "Anand Chatterjee",
      position: "GM, Planet Hollywood Beach Resort, Goa",
      rating: 4.5
    },
    {
      quote: "MARC is highly experienced and professional in the transaction advisory space. They have provided us with the ability to scale quickly and exceed client expectations.",
      author: "Rakesh Parikh",
      position: "Managing Director, Pivot Capital LLC",
      rating: 4.5
    }
  ];

  const caseStudies = [
    {
      title: 'Strategic Market Entry for Global Healthcare Brand',
      metric: '3X',
      metricLabel: 'Market Share Growth',
      category: 'Healthcare',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop&q=85'
    },
    {
      title: 'Digital Transformation for Hospitality Leader',
      metric: '70%',
      metricLabel: 'Operational Efficiency',
      category: 'Hospitality',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop&q=85'
    },
    {
      title: 'M&A Advisory for Manufacturing Giant',
      metric: '$50M+',
      metricLabel: 'Deal Value',
      category: 'Manufacturing',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop&q=85'
    }
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-xl font-bold text-gray-900">MARC.</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-emerald-600 hover:text-emerald-700 font-medium">Home</a>
              <a href="#about" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">About</a>
              <a href="#services" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">Services</a>
              <a href="#case-studies" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">Portfolio</a>
              <a href="#blog" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">Blog</a>
              <a href="#contact" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">Contact</a>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <a href="tel:+919359628675" className="flex items-center text-gray-600 hover:text-emerald-600 transition-colors">
                <Phone className="w-4 h-4 mr-2" />
                <span className="font-medium">+91 93596 28675</span>
              </a>
              <div className="flex items-center space-x-2">
                <a href="#" className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:text-emerald-600 transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:text-emerald-600 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:text-emerald-600 transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              {mobileMenuOpen ? <X className="text-gray-900" /> : <Menu className="text-gray-900" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <a href="#home" className="block text-emerald-600 font-medium">Home</a>
              <a href="#about" className="block text-gray-600">About</a>
              <a href="#services" className="block text-gray-600">Services</a>
              <a href="#case-studies" className="block text-gray-600">Portfolio</a>
              <a href="#contact" className="block text-gray-600">Contact</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="py-20 lg:py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Image with Floating Pills */}
            <div className="relative order-2 lg:order-1">
              {/* Decorative Dots */}
              <div className="absolute -top-8 -left-8 w-32 h-32 grid grid-cols-5 gap-2">
                {[...Array(25)].map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-gray-200"></div>
                ))}
              </div>
              <div className="absolute -top-8 -left-4 text-yellow-500">
                <Star className="w-8 h-8 fill-current" />
              </div>
              
              <div className="relative rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=900&fit=crop&q=85"
                  alt="Business consulting"
                  className="w-full h-auto"
                />
                
                {/* Floating Service Pills */}
                <div className="absolute top-8 left-8 bg-white rounded-full px-6 py-3 shadow-xl flex items-center space-x-3 animate-float">
                  <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-semibold text-gray-900">Market Research</span>
                </div>
                
                <div className="absolute top-32 left-8 bg-white rounded-full px-6 py-3 shadow-xl flex items-center space-x-3 animate-float" style={{animationDelay: '1s'}}>
                  <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-semibold text-gray-900">Growth Strategy</span>
                </div>
                
                <div className="absolute top-56 left-8 bg-white rounded-full px-6 py-3 shadow-xl flex items-center space-x-3 animate-float" style={{animationDelay: '2s'}}>
                  <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-semibold text-gray-900">M&A Advisory</span>
                </div>
              </div>
            </div>

            {/* Hero Content */}
            <div className="order-1 lg:order-2">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Strategic Business Consulting Agency
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We're a global consulting firm delivering data-driven insights and strategic solutions to businesses across 30+ countries.
              </p>
              
              <Button
                onClick={scrollToContact}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg rounded-lg"
              >
                Get a Consultation
              </Button>
              
              <div className="mt-8 space-y-3">
                <div className="flex items-center text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-3" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-3" />
                  <span>Free 30 minute consultation</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-3" />
                  <span>Free business analysis report</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-24 text-gray-50">
            <path d="M0 0C480 120 960 120 1440 0V120H0V0Z" fill="currentColor" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50 relative">
        <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
          <svg viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2" className="text-emerald-600" />
            <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="2" className="text-emerald-600" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Leading Business Consulting Firm Based in India
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              MARC combines deep industry experience, Big 4 expertise, and cutting-edge analytics to deliver insights that help businesses make better decisions and achieve sustainable growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-emerald-600 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.quote.substring(0, 80)}..."</p>
                <p className="text-sm text-gray-500">Rated {testimonial.rating} on Trustpilot</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              variant="outline"
              className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-8 py-6 text-lg rounded-full"
            >
              View Our Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-emerald-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1440 320">
            <path fill="white" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-white mb-6 md:mb-0">
              <h2 className="text-3xl lg:text-4xl font-bold mb-2">Get free business consultation online</h2>
              <p className="text-emerald-100 text-lg">Contact us and get free strategic consultation for your business.</p>
            </div>
            <Button
              onClick={scrollToContact}
              className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-6 text-lg rounded-lg whitespace-nowrap"
            >
              Get a Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Clients Logos */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-gray-500 mb-8 font-medium">Trusted by leading companies</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-40">
            {['Envato', 'Unsplash', 'GitHub', 'Awwwards'].map((brand, index) => (
              <div key={index} className="flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-400">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Providing the Best Consulting Solutions for Our Clients
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Our consulting services combine deep industry expertise with data-driven insights to help businesses navigate complexity and achieve their strategic goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="relative">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-emerald-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="text-gray-500">{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA with Image */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=85"
                alt="Consultation"
                className="rounded-3xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Looking for exclusive consulting services? Contact us today.
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Get free online consultation for your brand and discover how we can help you achieve your business goals.
              </p>
              <Button
                onClick={scrollToContact}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg rounded-lg"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="py-20 bg-white relative">
        <div className="absolute top-20 right-20 w-48 h-48 opacity-10">
          <svg viewBox="0 0 200 200" fill="currentColor" className="text-emerald-600">
            <path d="M0 100 Q50 0, 100 0 T200 100 T100 200 T0 100" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Case Studies</h2>
            <p className="text-xl text-gray-600">We help brands and businesses stand out in the changing landscape.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['Business to business', 'Non-profit business', 'Business to customer', 'Ecommerce'].map((cat, idx) => (
              <button key={idx} className="px-6 py-2 rounded-full border border-gray-300 hover:border-emerald-600 hover:text-emerald-600 transition-colors">
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{study.title}</h3>
                  <div className="flex items-baseline space-x-2 mb-2">
                    <span className="text-4xl font-bold text-emerald-600">{study.metric}</span>
                  </div>
                  <p className="text-gray-500">{study.metricLabel}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-8 py-6 text-lg rounded-full"
            >
              Read All Case Studies
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-emerald-400 mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Clients Stories</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {testimonials.slice(0, 2).map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg">
                <div className="flex items-start space-x-6">
                  <img
                    src={`https://i.pravatar.cc/150?img=${index + 10}`}
                    alt={testimonial.author}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="text-4xl text-emerald-600 mb-4">"</div>
                    <p className="text-gray-600 italic mb-6 leading-relaxed">{testimonial.quote}</p>
                    <div className="font-bold text-gray-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-500">{testimonial.position}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="blog" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=400&fit=crop&q=85"
                alt="Newsletter"
                className="rounded-3xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Stay informed with our insights newsletter.
              </h2>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none"
                />
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 text-lg rounded-lg">
                  Subscribe Now
                </Button>
              </form>
              <p className="text-sm text-gray-500 mt-4">
                By sending the form you agree to the Terms & Conditions and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 relative">
        <div className="absolute bottom-0 right-0 w-64 h-64 opacity-10">
          <svg viewBox="0 0 200 200" fill="currentColor" className="text-emerald-600">
            <circle cx="100" cy="100" r="80" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Let's have a conversation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're open to talking to good people. Just say hello, and we'll start productive cooperation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Address</h3>
              <p className="text-gray-600 mb-4">
                2nd Floor, CMM Building,<br />
                Rua de Ourém, Panaji,<br />
                Goa 403001, India
              </p>
              <a href="#" className="text-emerald-600 hover:text-emerald-700 font-medium">See Map</a>
            </div>

            <div className="bg-white p-8 rounded-2xl text-center border-2 border-emerald-600">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Email</h3>
              <p className="text-gray-600 mb-4">contact@marcglocal.com</p>
              <a href="mailto:contact@marcglocal.com" className="text-emerald-600 hover:text-emerald-700 font-medium">Say Hello</a>
            </div>

            <div className="bg-white p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Phone</h3>
              <p className="text-gray-600 mb-4">+91 93596 28675</p>
              <a href="tel:+919359628675" className="text-emerald-600 hover:text-emerald-700 font-medium">Call now</a>
            </div>
          </div>

          <div className="bg-white p-12 rounded-3xl shadow-lg max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">We'd love to hear from you</h3>
            <form className="space-y-6">
              <input
                type="text"
                placeholder="Name"
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none"
              />
              <textarea
                rows="6"
                placeholder="Message"
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none resize-none"
              ></textarea>
              <p className="text-sm text-gray-500">
                All the fields are required. By sending the form you agree to the Terms & Conditions and Privacy Policy.
              </p>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 text-lg rounded-lg">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <span className="text-2xl font-bold text-white">MARC.</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                MARC is committed to Delivering Excellence & Partnering Success by driving Economic Growth through strategic consulting and market research.
              </p>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#about" className="hover:text-emerald-400 transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-emerald-400 transition-colors">Services</a></li>
                <li><a href="#case-studies" className="hover:text-emerald-400 transition-colors">Portfolio</a></li>
                <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Insights</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 Mangal Analytics and Research Consulting (MARC). All Rights Reserved.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-emerald-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;