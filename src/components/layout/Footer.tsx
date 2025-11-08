import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const teamMembers = [
    { name: "Anika Afroze", id: "0802410105101016" },
    { name: "Meftahul Jannat", id: "0802410105101024" },
    { name: "Nibadita Roy Nipa", id: "0802410105101025" },
    { name: "Sadia Sultana Lisa", id: "0802410105101034" },
  ];

  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary">HungerStream</h3>
            <p className="text-muted-foreground text-sm">
              Your favorite food delivery platform. Order from the best restaurants 
              in your area with fast and reliable delivery.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <Link to="/restaurants" className="block text-muted-foreground hover:text-primary transition-colors">
                Browse Restaurants
              </Link>
              <Link to="/auth" className="block text-muted-foreground hover:text-primary transition-colors">
                Sign Up
              </Link>
              <Link to="/restaurant/setup" className="block text-muted-foreground hover:text-primary transition-colors">
                Partner with Us
              </Link>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Help & Support
              </a>
            </div>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Legal</h4>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Cookie Policy
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Refund Policy
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail size={16} />
                <span>support@hungerstream.com</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone size={16} />
                <span>+880 1234-567890</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin size={16} />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        {/* Development Team */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="text-center mb-6">
            <h4 className="font-semibold text-foreground mb-4">Development Team</h4>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {teamMembers.map((member, index) => (
                <div 
                  key={index} 
                  className="bg-muted/50 rounded-lg p-4 border border-border/50 hover:bg-muted transition-colors"
                >
                  <p className="font-medium text-foreground text-sm">{member.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">ID: {member.id}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 HungerStream. All rights reserved. Built with ❤️ in Bangladesh.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;