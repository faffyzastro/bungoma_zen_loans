import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, TrendingUp, DollarSign, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoanApplicationModal from "@/components/LoanApplicationModal";
import trustImage from "@/assets/trust-handshake.jpg";

const BusinessLoans = () => {
  const benefits = [
    "Flexible loan amounts tailored to your business needs",
    "Competitive interest rates for SMEs",
    "Quick approval process",
    "Business growth support and advisory",
    "No collateral required for certain amounts",
    "Flexible repayment terms",
  ];

  const useCases = [
    {
      icon: TrendingUp,
      title: "Business Expansion",
      description: "Open new branches, increase inventory, or expand your operations",
    },
    {
      icon: DollarSign,
      title: "Working Capital",
      description: "Manage cash flow, pay suppliers, or cover operational expenses",
    },
    {
      icon: Users,
      title: "Equipment Financing",
      description: "Purchase machinery, vehicles, or technology for your business",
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
            Business Loans in <span className="text-primary">Bungoma</span>
          </h1>
          <p className="max-w-2xl text-lg text-secondary-foreground/90 md:text-xl mb-8">
            Grow your business with tailored financing solutions for SMEs. Fast approval, competitive rates.
          </p>
          <LoanApplicationModal
            trigger={
              <Button variant="hero" size="lg">
                Apply Now
              </Button>
            }
          />
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Perfect For Your Business Needs
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Whether you're starting, growing, or scaling, we have the right financing solution
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {useCases.map((useCase, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow">
                <CardContent className="pt-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4">
                    <useCase.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
                  <p className="text-muted-foreground">{useCase.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Why Choose Our Business Loans?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 bg-background rounded-lg hover:shadow-md transition-shadow">
                  <Check className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <p className="text-lg">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Eligibility Requirements
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-4">For Small Businesses</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Business operating for at least 6 months</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Valid business permit or registration</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Bank statements (3 months)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>National ID and KRA PIN</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-4">For Larger Loans</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>All small business requirements</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Business plan or proposal</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Collateral (logbook or title deed)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Financial statements</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Supporting Local Businesses Since 2014
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We've helped over 500 businesses in Bungoma grow and thrive with our flexible financing solutions.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <p className="text-muted-foreground">Businesses Funded</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">KES 200M+</div>
                <p className="text-muted-foreground">Total Disbursed</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">95%</div>
                <p className="text-muted-foreground">Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Grow Your Business?
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Let's discuss how we can help your business succeed. Apply now or schedule a consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <LoanApplicationModal
              trigger={
                <Button variant="secondary" size="lg" className="text-lg px-8">
                  Apply for Business Loan
                </Button>
              }
            />
            <Button variant="outline" size="lg" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BusinessLoans;
