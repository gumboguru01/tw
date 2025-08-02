import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Smartphone, 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Twinkle Mobiles</h3>
                  <p className="text-sm text-secondary-foreground/70">Your Mobile World</p>
                </div>
              </div>
              <p className="text-secondary-foreground/80">
                Zimbabwe's premier destination for the latest smartphones, accessories, and mobile technology. 
                Quality products, expert service, unbeatable prices.
              </p>
              <div className="flex gap-3">
                <Button variant="ghost" size="icon" className="text-secondary-foreground/70 hover:text-primary">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-secondary-foreground/70 hover:text-primary">
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-secondary-foreground/70 hover:text-primary">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-secondary-foreground/70 hover:text-primary">
                  <Youtube className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <nav className="space-y-2">
                {[
                  "New Arrivals",
                  "Best Sellers", 
                  "Special Offers",
                  "iPhone Collection",
                  "Samsung Galaxy",
                  "Accessories",
                  "Repair Services"
                ].map((link) => (
                  <Button 
                    key={link}
                    variant="ghost" 
                    className="justify-start p-0 h-auto text-secondary-foreground/80 hover:text-primary"
                  >
                    {link}
                  </Button>
                ))}
              </nav>
            </div>

            {/* Customer Service */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Customer Service</h4>
              <nav className="space-y-2">
                {[
                  "Contact Us",
                  "Track Your Order",
                  "Shipping Info",
                  "Returns & Exchanges",
                  "Warranty",
                  "FAQ",
                  "Size Guide"
                ].map((link) => (
                  <Button 
                    key={link}
                    variant="ghost" 
                    className="justify-start p-0 h-auto text-secondary-foreground/80 hover:text-primary"
                  >
                    {link}
                  </Button>
                ))}
              </nav>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Get in Touch</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Visit Our Store</p>
                    <p className="text-secondary-foreground/80 text-sm">
                      123 Mobile Street<br />
                      Harare, Zimbabwe
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Call Us</p>
                    <p className="text-secondary-foreground/80 text-sm">+263 XX XXX XXXX</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Email Us</p>
                    <p className="text-secondary-foreground/80 text-sm">hello@twinklemobiles.co.zw</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Store Hours</p>
                    <p className="text-secondary-foreground/80 text-sm">
                      Mon-Fri: 9AM-7PM<br />
                      Sat: 9AM-5PM<br />
                      Sun: 10AM-4PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-secondary-foreground/20 py-8">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-lg font-semibold mb-2">Stay Updated</h4>
            <p className="text-secondary-foreground/80 mb-4">
              Get notified about new arrivals and exclusive deals
            </p>
            <div className="flex gap-2">
              <Input 
                placeholder="Enter your email" 
                className="flex-1 bg-background border-secondary-foreground/20"
              />
              <Button variant="default">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-secondary-foreground/20 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-secondary-foreground/80 text-sm">
              © 2024 Twinkle Mobiles. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Button variant="ghost" className="p-0 h-auto text-secondary-foreground/80 hover:text-primary">
                Privacy Policy
              </Button>
              <Button variant="ghost" className="p-0 h-auto text-secondary-foreground/80 hover:text-primary">
                Terms of Service
              </Button>
              <Button variant="ghost" className="p-0 h-auto text-secondary-foreground/80 hover:text-primary">
                Cookie Policy
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;