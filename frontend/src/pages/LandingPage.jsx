import React, { useState } from 'react';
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
  Star,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Facebook,
  Linkedin,
  Twitter,
  Calendar
} from 'lucide-react';

const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white border-b border-gray-100 z-50">
        <div className="max-w-[1400px] mx-auto px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 bg-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">MARC.</span>
            </div>

            <div className="hidden lg:flex items-center space-x-10">
              <a href="#home" className="text-[15px] font-medium text-emerald-600 hover:text-emerald-700 transition-colors">Home</a>
              <a href="#about" className="text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">About</a>
              <a href="#services" className="text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">Services</a>
              <a href="#portfolio" className="text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">Portfolio</a>
              <a href="#blog" className="text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">Blog</a>
              <a href="#contact" className="text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">Contact</a>
            </div>

            <div className="hidden lg:flex items-center space-x-6">
              <a href="tel:+919359628675" className="flex items-center text-[15px] font-medium text-gray-700 hover:text-emerald-600 transition-colors">
                <Phone className="w-4 h-4 mr-2" />
                +91 93596 28675
              </a>
              <div className="flex items-center space-x-2">
                <a href="#" className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:text-emerald-600 transition-all">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:text-emerald-600 transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:border-emerald-600 hover:text-emerald-600 transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden mt-6 pb-4 space-y-4">
              <a href="#home" className="block text-emerald-600 font-medium">Home</a>
              <a href="#about" className="block text-gray-700 font-medium">About</a>
              <a href="#services" className="block text-gray-700 font-medium">Services</a>
              <a href="#portfolio" className="block text-gray-700 font-medium">Portfolio</a>
              <a href="#contact" className="block text-gray-700 font-medium">Contact</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 pb-32 bg-white relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left - Image with Pills */}
            <div className="relative order-2 lg:order-1 mt-12">
              <div className="absolute -top-10 -left-10 grid grid-cols-10 gap-[6px] opacity-30">
                {[...Array(50)].map((_, i) => (
                  <div key={i} className="w-[6px] h-[6px] rounded-full bg-gray-300"></div>
                ))}
              </div>
              
              <div className="absolute -top-6 left-8 z-10">
                <Star className="w-10 h-10 text-yellow-400 fill-yellow-400" />
              </div>

              <div className="relative rounded-[32px] overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700&h=850&fit=crop&q=90"
                  alt="Business Professional"
                  className="w-full h-auto"
                />
                
                <div className="absolute top-10 left-8 bg-white rounded-full pl-2 pr-5 py-2 shadow-2xl flex items-center space-x-3">
                  <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold text-gray-900 text-[15px]">Market Research</span>
                </div>
                
                <div className="absolute top-32 left-8 bg-white rounded-full pl-2 pr-5 py-2 shadow-2xl flex items-center space-x-3">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold text-gray-900 text-[15px]">Growth Strategy</span>
                </div>
                
                <div className="absolute top-[224px] left-8 bg-white rounded-full pl-2 pr-5 py-2 shadow-2xl flex items-center space-x-3">
                  <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Globe2 className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold text-gray-900 text-[15px]">M&A Advisory</span>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div className="order-1 lg:order-2 pt-8">
              <h1 className="text-[64px] leading-[1.1] font-bold text-gray-900 mb-7">
                Strategic Business<br/>Consulting Agency
              </h1>
              <p className="text-[18px] text-gray-600 leading-[1.7] mb-8">
                We're a global consulting firm delivering data-driven insights and strategic solutions to businesses across 30+ countries.
              </p>
              
              <Button
                onClick={scrollToContact}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-14 text-[15px] font-medium rounded-md mb-8"
              >
                Get a Consultation
              </Button>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-600 text-[15px]">No credit card required</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-600 text-[15px]">Free 30 minute consultation</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-600 text-[15px]">Free business analysis report</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 w-full">
          <svg viewBox="0 0 1440 100" fill="none" className="w-full h-20 text-gray-50">
            <path d="M0,50 Q360,0 720,50 T1440,50 L1440,100 L0,100 Z" fill="currentColor"/>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-gray-50 relative">
        <div className="absolute top-20 right-20">
          <svg className="w-48 h-48 opacity-5" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="3" fill="none" className="text-emerald-600"/>
            <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="3" fill="none" className="text-emerald-600"/>
          </svg>
        </div>

        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-[48px] leading-[1.2] font-bold text-gray-900 mb-6">
              Leading Business Consulting Firm<br/>Based in India
            </h2>
            <p className="text-[18px] text-gray-600 leading-[1.7] max-w-4xl mx-auto">
              MARC combines deep industry experience, Big 4 expertise, and cutting-edge analytics to deliver insights that help businesses make better decisions and achieve sustainable growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-14">
            {[
              { text: 'Really impressed with the service and the results!' },
              { text: 'Excellent service for targeted lead generation.' },
              { text: 'I have super enjoyed working with MARC.' }
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-emerald-600 fill-emerald-600 mr-1" />
                  ))}
                </div>
                <p className="text-gray-700 text-[15px] leading-[1.7] mb-4 italic">"{item.text}"</p>
                <p className="text-gray-500 text-[13px]">Rated 4.5 on Trustpilot</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              variant="outline"
              className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white h-14 px-8 text-[15px] font-medium rounded-full"
            >
              View Our Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-emerald-500 to-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1440 320">
            <path fill="white" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <h2 className="text-[36px] font-bold mb-2">Get free business consultation online</h2>
              <p className="text-emerald-50 text-[16px]">Contact us and get free strategic consultation for your business.</p>
            </div>
            <Button
              onClick={scrollToContact}
              className="bg-white text-emerald-600 hover:bg-gray-50 h-14 px-8 text-[15px] font-medium rounded-md whitespace-nowrap flex-shrink-0"
            >
              Get a Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Clients Logos */}
      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-8">
          <p className="text-center text-gray-500 mb-10 text-[14px] font-medium">Trusted by leading companies</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">
            {['Envato', 'Unsplash', 'GitHub', 'Awwwards'].map((brand) => (
              <div key={brand} className="flex items-center justify-center opacity-30 grayscale hover:opacity-60 hover:grayscale-0 transition-all">
                <span className="text-3xl font-bold text-gray-600">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-[48px] leading-[1.2] font-bold text-gray-900 mb-6">
              Providing the Best Consulting Solutions<br/>for Our Clients
            </h2>
            <p className="text-[17px] text-gray-600 max-w-4xl mx-auto leading-[1.7]">
              Our consulting services combine deep industry expertise with data-driven insights to help businesses navigate complexity and achieve their strategic goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
            {[
              { icon: BarChart3, title: 'Market Research', desc: 'In-depth market analysis and consumer insights to drive informed business decisions and identify growth opportunities.', items: ['Market Sizing', 'Consumer Insights', 'Competitive Analysis'] },
              { icon: TrendingUp, title: 'Growth Strategy', desc: 'Strategic planning to overcome challenges and achieve sustainable expansion with measurable outcomes.', items: ['Strategic Planning', 'SOP Development', 'Financial Modeling'] },
              { icon: Briefcase, title: 'Mergers & Acquisitions', desc: 'Expert guidance through due diligence, valuation, and deal advisory for strategic transactions.', items: ['Due Diligence', 'Valuation', 'Deal Advisory'] },
              { icon: Globe2, title: 'Internationalization', desc: 'Designing strategies for products and services to expand across multiple countries seamlessly.', items: ['Market Entry', 'Global Strategy', 'Partnerships'] }
            ].map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center">
                      <Icon className="w-8 h-8 text-emerald-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[22px] font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-[15px] text-gray-600 leading-[1.7] mb-4">{service.desc}</p>
                    <ul className="space-y-1">
                      {service.items.map((item, i) => (
                        <li key={i} className="text-[14px] text-gray-500">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA with Image - Green Gradient */}
      <section className="py-32 bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1440 320">
            <path fill="white" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=500&fit=crop&q=85"
                alt="Consultation"
                className="rounded-[32px] shadow-2xl w-full"
              />
            </div>
            <div>
              <h2 className="text-[42px] leading-[1.2] font-bold mb-6">
                Looking for exclusive consulting services? Contact us today.
              </h2>
              <p className="text-[17px] text-emerald-50 mb-8 leading-[1.7]">
                Get free online consultation for your brand and discover how we can help you achieve your business goals.
              </p>
              <Button
                onClick={scrollToContact}
                className="bg-white text-emerald-600 hover:bg-gray-50 h-14 px-8 text-[15px] font-medium rounded-md"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="portfolio" className="py-32 bg-white relative">
        <div className="absolute top-20 right-20">
          <svg className="w-56 h-56 opacity-5" viewBox="0 0 200 200" fill="currentColor">
            <path d="M0 100 Q50 0, 100 0 T200 100 T100 200 T0 100" className="text-emerald-600"/>
          </svg>
        </div>

        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-[48px] font-bold text-gray-900 mb-4">Case Studies</h2>
            <p className="text-[17px] text-gray-600">We help brands and businesses stand out in the changing landscape.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {['Business to business', 'Non-profit business', 'Business to customer', 'Ecommerce'].map((cat) => (
              <button key={cat} className="px-6 py-2.5 rounded-full border-2 border-gray-200 hover:border-emerald-600 hover:text-emerald-600 text-[14px] font-medium">
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&h=350&fit=crop&q=85', title: 'Strategic Market Entry for Global Healthcare Brand', metric: '3X', label: 'Market Share Growth' },
              { img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=500&h=350&fit=crop&q=85', title: 'Digital Transformation for Hospitality Leader', metric: '70%', label: 'Operational Efficiency' },
              { img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=350&fit=crop&q=85', title: 'M&A Advisory for Manufacturing Giant', metric: '$50M+', label: 'Deal Value' }
            ].map((study, idx) => (
              <Card key={idx} className="group overflow-hidden hover:shadow-2xl rounded-2xl border-0">
                <div className="relative overflow-hidden">
                  <img src={study.img} alt={study.title} className="w-full h-56 object-cover"/>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-[19px] font-bold text-gray-900 mb-6 leading-[1.4]">{study.title}</h3>
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-emerald-600">{study.metric}</span>
                  </div>
                  <p className="text-gray-500 text-[14px]">{study.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-14">
            <Button
              variant="outline"
              className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white h-14 px-8 text-[15px] font-medium rounded-full"
            >
              Read All Case Studies
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Three Steps Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-[48px] font-bold text-gray-900 mb-4">Three Simple Steps to Work with Us</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: 'Step 1', title: 'Planning the Roadmap', desc: 'We analyze your business needs and develop a strategic roadmap for growth.' },
              { step: 'Step 2', title: 'Strategy Implementation', desc: 'Our team works alongside you to execute the strategy with precision.' },
              { step: 'Step 3', title: 'Optimizing Through Empowerment', desc: 'We ensure sustainable results through continuous optimization and support.' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="mb-6">
                  <span className="inline-block px-5 py-2 bg-emerald-100 text-emerald-600 rounded-full text-[13px] font-semibold">{item.step}</span>
                </div>
                <h3 className="text-[22px] font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-[15px] text-gray-600 leading-[1.7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Full */}
      <section className="py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-[48px] font-bold text-gray-900">Clients Stories</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              { img: 'https://i.pravatar.cc/200?img=12', quote: 'MARC brings a unique blend of big 4 exposure with a local lineage. That gives them a unique perspective and insight to add value to corporates.', author: 'Deepak Tripathi', role: 'President, Tulip Diagnostics' },
              { img: 'https://i.pravatar.cc/200?img=15', quote: 'We were immensely satisfied with the attention to detailing. The team was highly sensitive to our needs, very flexible and result oriented.', author: 'Anand Chatterjee', role: 'GM, Planet Hollywood' }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-50 to-white p-10 rounded-3xl">
                <div className="flex items-start space-x-6">
                  <img src={testimonial.img} alt={testimonial.author} className="w-24 h-24 rounded-full object-cover flex-shrink-0"/>
                  <div className="flex-1">
                    <div className="text-6xl text-emerald-600 leading-none mb-4">"</div>
                    <p className="text-[16px] text-gray-700 leading-[1.7] mb-6 italic">{testimonial.quote}</p>
                    <div className="font-bold text-gray-900 text-[15px]">{testimonial.author}</div>
                    <div className="text-gray-500 text-[13px] mt-1">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner 2 */}
      <section className="py-20 bg-gradient-to-r from-emerald-500 to-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1440 320">
            <path fill="white" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-8 relative z-10 text-center">
          <h2 className="text-[42px] font-bold text-white mb-4">Business Consulting Jumpstart</h2>
          <p className="text-emerald-50 text-[17px] mb-8">The business consulting audit is generally conducted by a third person, not a member of an organization.</p>
          <Button
            onClick={scrollToContact}
            className="bg-white text-emerald-600 hover:bg-gray-50 h-14 px-8 text-[15px] font-medium rounded-md"
          >
            Get a Consultation
          </Button>
          
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            {['Business to business', 'Non-profit business', 'Business to customer', 'Ecommerce'].map((cat) => (
              <span key={cat} className="px-5 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-[13px] font-medium border border-white/20">
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid lg:grid-cols-12 gap-12 mb-12">
            {/* Left Side - Text and Button */}
            <div className="lg:col-span-4">
              <h2 className="text-[48px] leading-[1.1] font-bold text-gray-900 mb-4">Our Blog</h2>
              <p className="text-[17px] text-gray-600 leading-[1.7] mb-8">Check the best consulting resources and the latest news about our company.</p>
              <Button
                className="bg-pink-500 hover:bg-pink-600 text-white h-14 px-8 text-[15px] font-medium rounded-full flex items-center"
              >
                Read All Articles
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            {/* Right Side - Blog Cards */}
            <div className="lg:col-span-8">
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  { img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&q=85', title: 'Content Marketing Steps That Will Help You to Grow Your Business', desc: 'The macro-environment, over which a firm holds little control, consists of a variety of external factors that manifest on a large scale.', date: 'February 13, 2022', category: 'Articles' },
                  { img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop&q=85', title: 'Top Five Trends for Small Investment Companies Marketing', desc: 'The micro-environment, over which a firm holds a greater amount control, typically includes Employees, Suppliers and the Media.', date: 'February 11, 2023', category: 'Tutorials' }
                ].map((blog, idx) => (
                  <Card key={idx} className="group overflow-hidden hover:shadow-2xl rounded-2xl border-0">
                    <div className="relative overflow-hidden">
                      <img src={blog.img} alt={blog.title} className="w-full h-56 object-cover"/>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-[20px] font-bold text-gray-900 mb-3 leading-[1.3] hover:text-emerald-600 cursor-pointer">
                        {blog.title}
                      </h3>
                      <p className="text-[15px] text-gray-600 leading-[1.7] mb-4">
                        {blog.desc}
                      </p>
                      <div className="flex items-center text-[13px] text-gray-500">
                        {blog.date}
                        <span className="mx-2">•</span>
                        {blog.category}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter - Green Gradient */}
      <section className="py-32 bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1440 320">
            <path fill="white" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=700&h=500&fit=crop&q=85"
                alt="Newsletter"
                className="rounded-[32px] shadow-2xl w-full"
              />
            </div>
            <div>
              <h2 className="text-[42px] leading-[1.2] font-bold mb-6">
                Stay informed with our insights newsletter.
              </h2>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-6 h-14 border-2 border-white/30 bg-white/10 backdrop-blur-sm rounded-lg focus:border-white focus:outline-none text-[15px] text-white placeholder-white/70"
                />
                <Button className="w-full bg-white text-emerald-600 hover:bg-gray-50 h-14 text-[15px] font-medium rounded-lg">
                  Subscribe Now
                </Button>
              </form>
              <p className="text-[13px] text-emerald-100 mt-4">
                By sending the form you agree to the Terms & Conditions and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-8 mb-16">
          <div className="text-center">
            <h2 className="text-[48px] leading-[1.1] font-bold text-gray-900 mb-4">
              Let's have a conversation
            </h2>
            <p className="text-[17px] text-gray-600 max-w-3xl mx-auto leading-[1.7]">
              We're open to talking to good people. Just say hello, and we'll start productive cooperation. Start your own success story.
            </p>
          </div>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Side - Green Gradient with Contact Cards */}
            <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-700 p-12 rounded-3xl relative overflow-hidden shadow-lg">
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 1440 320">
                  <path fill="white" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
              </div>

              <div className="relative z-10 space-y-6 h-full flex flex-col justify-center">
                {/* Address Card */}
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-7 h-7 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[18px] font-bold text-gray-900 mb-2">Address</h3>
                      <p className="text-[14px] text-gray-600 leading-[1.6] mb-2">
                        2nd Floor, CMM Building, Rua de Ourém, Panaji, Goa 403001, India
                      </p>
                      <a href="#" className="text-emerald-600 hover:text-emerald-700 font-medium text-[13px] underline">See Map</a>
                    </div>
                  </div>
                </div>

                {/* Email Card */}
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-7 h-7 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[18px] font-bold text-gray-900 mb-2">Email</h3>
                      <p className="text-[14px] text-gray-600 mb-2">contact@marcglocal.com</p>
                      <a href="mailto:contact@marcglocal.com" className="text-emerald-600 hover:text-emerald-700 font-medium text-[13px] underline">Say Hello</a>
                    </div>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-7 h-7 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[18px] font-bold text-gray-900 mb-2">Phone</h3>
                      <p className="text-[14px] text-gray-600 mb-2">+91 93596 28675</p>
                      <a href="tel:+919359628675" className="text-emerald-600 hover:text-emerald-700 font-medium text-[13px] underline">Call now</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - White Form in Rounded Card */}
            <div className="flex items-center">
              <div className="w-full">
                <div className="bg-white rounded-3xl p-10 shadow-lg border-2 border-gray-100">
                  <h3 className="text-[38px] leading-[1.1] font-bold text-gray-900 mb-8">We'd love to hear from you</h3>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[15px] font-medium text-gray-900 mb-2">Name</label>
                        <input
                          type="text"
                          placeholder="Enter your name"
                          className="w-full px-5 h-12 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none text-[15px] bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[15px] font-medium text-gray-900 mb-2">Email</label>
                        <input
                          type="email"
                          placeholder="Enter your email"
                          className="w-full px-5 h-12 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none text-[15px] bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[15px] font-medium text-gray-900 mb-2">Message</label>
                      <textarea
                        rows="5"
                        placeholder="Enter your message"
                        className="w-full px-5 py-4 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none resize-none text-[15px] bg-white"
                      ></textarea>
                    </div>
                    <p className="text-[13px] text-gray-500 leading-[1.6]">
                      All the fields are required. By sending the form you agree to the <a href="#" className="text-emerald-600 hover:underline">Terms & Conditions</a> and <a href="#" className="text-emerald-600 hover:underline">Privacy Policy</a>.
                    </p>
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-14 text-[15px] font-medium rounded-lg">
                      Send Message
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-11 h-11 bg-emerald-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <span className="text-2xl font-bold text-white">MARC.</span>
              </div>
              <p className="text-[15px] text-gray-400 leading-[1.7] mb-6 max-w-md">
                MARC is committed to Delivering Excellence & Partnering Success by driving Economic Growth through strategic consulting and market research.
              </p>
            </div>

            <div>
              <h3 className="text-white font-bold text-[16px] mb-5">Company</h3>
              <ul className="space-y-3">
                <li><a href="#about" className="text-[14px] hover:text-emerald-400">About Us</a></li>
                <li><a href="#services" className="text-[14px] hover:text-emerald-400">Services</a></li>
                <li><a href="#portfolio" className="text-[14px] hover:text-emerald-400">Portfolio</a></li>
                <li><a href="#contact" className="text-[14px] hover:text-emerald-400">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-[16px] mb-5">Resources</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-[14px] hover:text-emerald-400">Insights</a></li>
                <li><a href="#" className="text-[14px] hover:text-emerald-400">Case Studies</a></li>
                <li><a href="#" className="text-[14px] hover:text-emerald-400">Careers</a></li>
                <li><a href="#" className="text-[14px] hover:text-emerald-400">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-[13px]">
              © 2025 Mangal Analytics and Research Consulting (MARC). All Rights Reserved.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-9 h-9 rounded-full border border-gray-700 flex items-center justify-center hover:border-emerald-400 hover:text-emerald-400">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-gray-700 flex items-center justify-center hover:border-emerald-400 hover:text-emerald-400">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-gray-700 flex items-center justify-center hover:border-emerald-400 hover:text-emerald-400">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;