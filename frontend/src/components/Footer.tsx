import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-card border-t mt-auto">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg medical-gradient flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              SkinCare<span className="text-gradient">AI</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground">
            AI-powered skin disease detection for early diagnosis and treatment.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-foreground mb-3">Quick Links</h4>
          <div className="space-y-2">
            {[{ l: "Home", p: "/" }, { l: "Doctors", p: "/doctors" }, { l: "About", p: "/about" }, { l: "Contact", p: "/contact" }].map(i => (
              <Link key={i.p} to={i.p} className="block text-sm text-muted-foreground hover:text-primary transition-colors">{i.l}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-foreground mb-3">Services</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Skin Disease Detection</p>
            <p>Doctor Consultation</p>
            <p>Treatment Plans</p>
            <p>Medical History</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-foreground mb-3">Contact</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>📞 +91 98765 43210</p>
            <p>✉️ support@skincareai.com</p>
            <p>📍 Hyderabad, Telangana, India</p>
          </div>
        </div>
      </div>
      <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
        © 2026 SkinCareAI. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
