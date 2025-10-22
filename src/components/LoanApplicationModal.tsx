import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface LoanApplicationModalProps {
  trigger?: React.ReactNode;
  onSuccess?: () => void;
}

const LoanApplicationModal = ({ trigger, onSuccess }: LoanApplicationModalProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    loanType: "",
    loanAmount: "",
    collateralValue: "",
    collateralDescription: "",
    message: "",
  });

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setIsAuthenticated(!!session);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please login to submit a loan application",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    if (!formData.fullName || !formData.phone || !formData.email || !formData.loanType || !formData.loanAmount) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    const { data: { session } } = await supabase.auth.getSession();
    
    const { error } = await supabase.from("loan_applications").insert({
      user_id: session!.user.id,
      full_name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      loan_type: formData.loanType,
      loan_amount: parseFloat(formData.loanAmount),
      collateral_value: formData.collateralValue ? parseFloat(formData.collateralValue) : null,
      collateral_description: formData.collateralDescription || null,
      message: formData.message || null,
    });

    setLoading(false);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to submit application. Please try again.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Application Submitted!",
      description: "We'll contact you within 24 hours to process your loan application.",
    });

    setFormData({
      fullName: "",
      phone: "",
      email: "",
      loanType: "",
      loanAmount: "",
      collateralValue: "",
      collateralDescription: "",
      message: "",
    });
    setOpen(false);
    
    if (onSuccess) {
      onSuccess();
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="hero" size="lg">
            Apply for Loan
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Loan Application</DialogTitle>
          <DialogDescription>
            Fill in your details and we'll get back to you within 24 hours.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+254 700 000 000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="loanType">Loan Type *</Label>
            <Select value={formData.loanType} onValueChange={(value) => setFormData({ ...formData, loanType: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select loan type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Logbook Loan">Logbook Loan</SelectItem>
                <SelectItem value="Title Deed Loan">Title Deed Loan</SelectItem>
                <SelectItem value="Business Loan">Business Loan</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="loanAmount">Loan Amount (KSh) *</Label>
            <Input
              id="loanAmount"
              type="number"
              placeholder="100000"
              value={formData.loanAmount}
              onChange={(e) => setFormData({ ...formData, loanAmount: e.target.value })}
              required
              min="0"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="collateralValue">Collateral Value (KSh)</Label>
            <Input
              id="collateralValue"
              type="number"
              placeholder="200000"
              value={formData.collateralValue}
              onChange={(e) => setFormData({ ...formData, collateralValue: e.target.value })}
              min="0"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="collateralDescription">Collateral Description</Label>
            <Input
              id="collateralDescription"
              placeholder="e.g., Toyota Corolla 2015 or 1-acre land in Nairobi"
              value={formData.collateralDescription}
              onChange={(e) => setFormData({ ...formData, collateralDescription: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message or Details</Label>
            <Textarea
              id="message"
              placeholder="Tell us more about your loan needs..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={4}
            />
          </div>

          <Button type="submit" variant="hero" className="w-full" size="lg" disabled={loading}>
            {loading ? "Submitting..." : "Submit Application"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LoanApplicationModal;
