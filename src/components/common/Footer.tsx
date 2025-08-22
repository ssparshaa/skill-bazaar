import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="font-bold text-xl gradient-text">SkillBazaar</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Connect with talented professionals and grow your business with quality services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/browse?category=web-development" className="text-muted-foreground hover:text-primary transition-colors">Web Development</Link></li>
              <li><Link to="/browse?category=graphic-design" className="text-muted-foreground hover:text-primary transition-colors">Graphic Design</Link></li>
              <li><Link to="/browse?category=writing" className="text-muted-foreground hover:text-primary transition-colors">Writing & Translation</Link></li>
              <li><Link to="/browse?category=marketing" className="text-muted-foreground hover:text-primary transition-colors">Digital Marketing</Link></li>
              <li><Link to="/browse?category=business" className="text-muted-foreground hover:text-primary transition-colors">Business Consulting</Link></li>
            </ul>
          </div>

          {/* For Professionals */}
          <div>
            <h3 className="font-semibold mb-4">For Professionals</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/signup" className="text-muted-foreground hover:text-primary transition-colors">Join as Professional</Link></li>
              <li><Link to="/dashboard" className="text-muted-foreground hover:text-primary transition-colors">Professional Dashboard</Link></li>
              <li><Link to="/help/selling" className="text-muted-foreground hover:text-primary transition-colors">Selling Guide</Link></li>
              <li><Link to="/help/best-practices" className="text-muted-foreground hover:text-primary transition-colors">Best Practices</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/help" className="text-muted-foreground hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 SkillBazaar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;