import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">Z</span>
              </div>
              <span className="text-xl font-bold">
                Zen<span className="text-primary">Loans</span>
              </span>
            </div>
            <p className="text-sm text-secondary-foreground/80 mb-4">
              Fast, secure, and flexible loans for Bungoma residents. Licensed by the Central Bank of Kenya.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-primary/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Loan Products</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/logbook-loans" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  Logbook Loans
                </Link>
              </li>
              <li>
                <Link to="/title-deed-loans" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  Title Deed Loans
                </Link>
              </li>
              <li>
                <Link to="/business-loans" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  Business Loans
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-secondary-foreground/80">
                  Bungoma Town, Kenya
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+254700000000" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  +254 700 000 000
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:info@zenloans.co.ke" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  info@zenloans.co.ke
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm text-secondary-foreground/60">
            © {new Date().getFullYear()} ZenLoans Kenya. All rights reserved. Licensed by the Central Bank of Kenya.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
