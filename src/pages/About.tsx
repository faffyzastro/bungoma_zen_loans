import { Card, CardContent } from "@/components/ui/card";
import { Shield, Target, Heart, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import trustImage from "@/assets/trust-handshake.jpg";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Trust & Security",
      description: "We maintain the highest standards of security and transparency in all our dealings.",
    },
    {
      icon: Target,
      title: "Customer First",
      description: "Your financial needs are our priority. We tailor solutions to fit your situation.",
    },
    {
      icon: Heart,
      title: "Community Focus",
      description: "As a Bungoma-based company, we're committed to supporting local economic growth.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Over 10 years of delivering reliable financial services with integrity.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${trustImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/70" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 py-20 text-secondary-foreground">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">
            About <span className="text-primary">ZenLoans Kenya</span>
          </h1>
          <p className="max-w-2xl text-lg text-secondary-foreground/90 md:text-xl">
            Your trusted financial partner in Bungoma County since 2014
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="border-2 border-primary/20">
              <CardContent className="pt-8">
                <h2 className="text-2xl font-bold mb-4 text-primary">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To provide fast, secure, and accessible financial solutions to individuals and businesses in Bungoma County, 
                  empowering them to achieve their financial goals and build a better future.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20">
              <CardContent className="pt-8">
                <h2 className="text-2xl font-bold mb-4 text-primary">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be the most trusted and preferred lending institution in Western Kenya, known for our customer-centric approach, 
                  transparency, and commitment to community development.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Our Story
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground mb-6">
                Founded in 2014, ZenLoans Kenya was born out of a simple observation: the people of Bungoma needed a 
                reliable, trustworthy financial partner who understood their unique needs. What started as a small office 
                in Bungoma Town has grown into a respected financial institution serving thousands of clients across the county.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Over the past decade, we've disbursed over KES 500 million in loans, helping families secure emergency funds, 
                entrepreneurs start and grow businesses, and farmers invest in their agricultural ventures. Our success is 
                measured not in profits alone, but in the dreams we've helped realize and the lives we've touched.
              </p>
              <p className="text-lg text-muted-foreground">
                Today, ZenLoans Kenya stands as a fully licensed financial institution regulated by the Central Bank of Kenya, 
                committed to maintaining the highest standards of service, security, and transparency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow">
                <CardContent className="pt-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10+</div>
              <p className="text-secondary-foreground/80">Years in Business</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5,000+</div>
              <p className="text-secondary-foreground/80">Happy Clients</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">KES 500M+</div>
              <p className="text-secondary-foreground/80">Loans Disbursed</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <p className="text-secondary-foreground/80">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Licensing */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Shield className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">
              Fully Licensed & Regulated
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              ZenLoans Kenya is a licensed financial institution regulated by the Central Bank of Kenya. 
              We adhere to all regulatory requirements and maintain the highest standards of compliance, 
              ensuring your money and personal information are always secure.
            </p>
            <p className="text-sm text-muted-foreground">
              License No: CBK/XXXX/2014 | Registered Office: Bungoma Town, Kenya
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
