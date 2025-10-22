import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, AlertCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoanApplicationModal from "@/components/LoanApplicationModal";
import logbookImage from "@/assets/logbook-car.jpg";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const LogbookLoans = () => {
  const requirements = [
    "Original car logbook (must be in your name)",
    "Valid Kenyan ID or Passport",
    "Recent passport-size photos",
    "Proof of residence (utility bill or lease agreement)",
    "Vehicle insurance certificate",
    "KRA PIN certificate",
  ];

  const benefits = [
    "Borrow up to 80% of your vehicle's value",
    "Keep and drive your car during the loan period",
    "Fast approval within 24 hours",
    "Flexible repayment terms (3-12 months)",
    "No hidden fees or charges",
    "Competitive interest rates",
  ];

  const faqs = [
    {
      question: "How long does it take to get a logbook loan?",
      answer: "Once you submit all required documents, we process and approve your loan within 24 hours. You'll receive your cash the same day or next business day.",
    },
    {
      question: "Can I still use my car while repaying the loan?",
      answer: "Yes! You keep full use of your vehicle throughout the loan period. We only hold your logbook as security until the loan is fully repaid.",
    },
    {
      question: "What happens if I can't repay on time?",
      answer: "We understand life happens. Contact us immediately if you're facing difficulties, and we'll work with you to restructure your repayment plan. Communication is key!",
    },
    {
      question: "What types of vehicles qualify?",
      answer: "We accept most private vehicles including cars, vans, and trucks. The vehicle must be in good condition, fully paid for, and registered in your name.",
    },
    {
      question: "Are there any penalties for early repayment?",
      answer: "No! We encourage early repayment and there are absolutely no penalties. In fact, you'll save on interest by paying off your loan early.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${logbookImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/70" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 py-20 text-secondary-foreground">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">
            Logbook Loans in <span className="text-primary">Bungoma</span>
          </h1>
          <p className="max-w-2xl text-lg text-secondary-foreground/90 md:text-xl mb-8">
            Get instant cash using your car logbook as collateral. Keep driving while you repay!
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

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose Our Logbook Loans?
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <p className="text-lg">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <Card className="p-8 bg-muted/30">
              <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <p className="text-sm text-muted-foreground">Loan Amount</p>
                  <p className="text-2xl font-bold text-primary">Up to 80% of car value</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="text-sm text-muted-foreground">Approval Time</p>
                  <p className="text-2xl font-bold text-primary">Within 24 Hours</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="text-sm text-muted-foreground">Repayment Period</p>
                  <p className="text-2xl font-bold text-primary">3-12 Months</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              What You Need to Apply
            </h2>
            <Card>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {requirements.map((requirement, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <p>{requirement}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-primary/10 rounded-lg flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    <strong>Note:</strong> All documents must be original and valid. Photocopies will not be accepted during verification.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                  <AccordionTrigger className="text-left hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Your Logbook Loan?
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Apply now and get cash within 24 hours. Fast, secure, and you keep your car!
          </p>
          <LoanApplicationModal
            trigger={
              <Button variant="secondary" size="lg" className="text-lg px-8">
                Apply Now
              </Button>
            }
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LogbookLoans;
