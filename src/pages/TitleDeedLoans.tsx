import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, AlertCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoanApplicationModal from "@/components/LoanApplicationModal";
import titleDeedImage from "@/assets/title-deed-land.jpg";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const TitleDeedLoans = () => {
  const requirements = [
    "Original title deed (must be in your name)",
    "Valid Kenyan ID or Passport",
    "Recent passport-size photos",
    "Proof of residence",
    "Land valuation report (we can arrange this)",
    "KRA PIN certificate",
    "Spousal consent (if married)",
  ];

  const benefits = [
    "Higher loan amounts based on land value",
    "Longer repayment periods (up to 24 months)",
    "Competitive interest rates",
    "Free land valuation service",
    "Secure and transparent process",
    "Your land remains yours",
  ];

  const faqs = [
    {
      question: "How much can I borrow using my title deed?",
      answer: "You can typically borrow up to 70% of your land's market value. The exact amount depends on the location, size, and development status of your property. We'll conduct a free valuation to determine the loan amount.",
    },
    {
      question: "What types of land qualify for title deed loans?",
      answer: "We accept agricultural land, residential plots, and commercial properties. The land must have a clean title deed in your name with no existing encumbrances or disputes.",
    },
    {
      question: "How long is the repayment period?",
      answer: "Title deed loans offer flexible repayment terms from 6 to 24 months, depending on the loan amount and your repayment capacity. We work with you to create a comfortable repayment schedule.",
    },
    {
      question: "Can I get a loan if my land is in a rural area?",
      answer: "Yes! We provide loans for land in all areas of Bungoma County, including rural locations. However, accessibility and market value will be factors in the loan assessment.",
    },
    {
      question: "What happens to my land during the loan period?",
      answer: "Your land remains fully yours to use and develop. We simply hold the title deed as security until you complete your loan repayment. Once repaid, the title deed is immediately returned to you.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${titleDeedImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/70" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 py-20 text-secondary-foreground">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">
            Title Deed Loans in <span className="text-primary">Bungoma</span>
          </h1>
          <p className="max-w-2xl text-lg text-secondary-foreground/90 md:text-xl mb-8">
            Unlock the value of your land with our secure title deed loans. Higher amounts, longer terms.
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
                Why Choose Our Title Deed Loans?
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
                  <p className="text-2xl font-bold text-primary">Up to 70% of land value</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="text-sm text-muted-foreground">Approval Time</p>
                  <p className="text-2xl font-bold text-primary">2-3 Business Days</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="text-sm text-muted-foreground">Repayment Period</p>
                  <p className="text-2xl font-bold text-primary">6-24 Months</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Our Simple Process
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Apply", desc: "Submit your application with required documents" },
                { step: "2", title: "Valuation", desc: "We conduct a free professional land valuation" },
                { step: "3", title: "Approval", desc: "Get your loan offer within 2-3 days" },
                { step: "4", title: "Disburse", desc: "Receive your funds directly to your account" },
              ].map((item, idx) => (
                <Card key={idx} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      {item.step}
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20">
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
                    <strong>Important:</strong> The title deed must be free from any encumbrances, disputes, or existing loans. We'll conduct a thorough search to verify ownership.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6 bg-background">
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
            Ready to Unlock Your Land's Value?
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Get started with your title deed loan application today. Free valuation included!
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

export default TitleDeedLoans;
