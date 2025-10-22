import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, FileText, Shield, Clock, Award, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoanApplicationModal from "@/components/LoanApplicationModal";
import heroImage from "@/assets/hero-bg.jpg";
import trustImage from "@/assets/trust-handshake.jpg";
import logbookImage from "@/assets/logbook-car.jpg";
import titleDeedImage from "@/assets/title-deed-land.jpg";
import { Link } from "react-router-dom";

const Index = () => {
  const loanOptions = [
    {
      title: "Logbook Loans",
      description: "Get instant cash using your car logbook as collateral. Keep driving while you repay.",
      icon: logbookImage,
      link: "/logbook-loans",
      features: ["Up to 80% of car value", "Flexible repayment", "Keep your car"],
    },
    {
      title: "Title Deed Loans",
      description: "Use your land title deed to access quick financing. Secure and transparent process.",
      icon: titleDeedImage,
      link: "/title-deed-loans",
      features: ["Higher loan amounts", "Longer repayment terms", "Competitive rates"],
    },
    {
      title: "Business Loans",
      description: "Grow your business with tailored financing solutions for SMEs in Bungoma.",
      icon: trustImage,
      link: "/business-loans",
      features: ["Working capital", "Equipment financing", "Business expansion"],
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Apply Online",
      description: "Fill out our simple application form with your details and collateral information.",
    },
    {
      number: "02",
      title: "Get Valuation",
      description: "Our team will assess your collateral and provide you with a competitive loan offer.",
    },
    {
      number: "03",
      title: "Receive Cash",
      description: "Once approved, get your cash within 24 hours. Fast, secure, and hassle-free.",
    },
  ];

  const testimonials = [
    {
      name: "James Wafula",
      location: "Bungoma Town",
      quote: "I got my logbook loan in less than 24 hours! The process was smooth and the team was very professional.",
      rating: 5,
    },
    {
      name: "Mary Nekesa",
      location: "Webuye",
      quote: "ZenLoans helped me expand my business with a title deed loan. Great rates and excellent customer service!",
      rating: 5,
    },
    {
      name: "Peter Wanyama",
      location: "Bumula",
      quote: "Fast, reliable, and trustworthy. I highly recommend ZenLoans to anyone in Bungoma looking for quick financing.",
      rating: 5,
    },
  ];

  const trustBadges = [
    {
      icon: Shield,
      title: "Licensed by CBK",
      description: "Fully licensed by the Central Bank of Kenya",
    },
    {
      icon: Award,
      title: "10+ Years Experience",
      description: "Serving Bungoma residents since 2014",
    },
    {
      icon: Users,
      title: "5,000+ Happy Clients",
      description: "Trusted by thousands across Bungoma County",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/70" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 py-20 text-center text-secondary-foreground">
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            Get Cash in <span className="text-primary">24 Hours</span>
            <br />
            Using Your Car or Land in Bungoma
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-secondary-foreground/90 md:text-xl">
            Fast, secure, and flexible logbook & title deed loans for Bungoma residents.
            Licensed by the Central Bank of Kenya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <LoanApplicationModal
              trigger={
                <Button variant="hero" size="lg" className="text-lg px-8">
                  Apply Now
                </Button>
              }
            />
            <Button variant="outline" size="lg" asChild className="bg-transparent border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Get your loan in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-all hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="text-5xl font-bold text-primary/20 mb-4">{step.number}</div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Options */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Loan Products
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose the loan that best fits your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {loanOptions.map((option, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-2xl transition-all group">
                <div className="h-48 overflow-hidden">
                  <img
                    src={option.icon}
                    alt={option.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{option.title}</h3>
                  <p className="text-muted-foreground mb-4">{option.description}</p>
                  <ul className="space-y-2 mb-6">
                    {option.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <Check className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full" asChild>
                    <Link to={option.link}>Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {trustBadges.map((badge, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4">
                  <badge.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{badge.title}</h3>
                <p className="text-secondary-foreground/80">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground text-lg">
              Real stories from satisfied customers in Bungoma
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-primary text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-foreground mb-4 italic">"{testimonial.quote}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Apply now and get your loan approved within 24 hours. Fast, secure, and hassle-free.
          </p>
          <LoanApplicationModal
            trigger={
              <Button variant="secondary" size="lg" className="text-lg px-8">
                Apply for Loan Today
              </Button>
            }
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
