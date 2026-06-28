import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Send,
} from "lucide-react";
import logo from "@/assets/orbitnexa-logo-2.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

const services = [
  { name: "PR Services", href: "/services/pr-services" },
  { name: "Digital Marketing", href: "/services/digital-marketing" },
  { name: "Performance Marketing", href: "/services/performance-marketing" },
  { name: "Search Engine Optimization", href: "/services/seo" },
  { name: "Website and App Development", href: "/services/website-app-development" },
  { name: "Software/ERP/CRM Development", href: "/services/software-erp-crm" },
];

const socials = [
  { icon: Facebook, link: "https://facebook.com", label: "Facebook" },
  // { icon: Twitter, link: "https://twitter.com", label: "Twitter" },
  { icon: Linkedin, link: "https://www.linkedin.com/in/orbit-nexa-439672386/", label: "LinkedIn" },
  { icon: Instagram, link: "https://instagram.com/orbitnexa360/", label: "Instagram" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast({ title: "Subscribed!", description: "Thanks for joining the OrbitNexa newsletter." });
    setEmail("");
  };

  return (
    <footer className="relative bg-foreground text-background overflow-hidden" role="contentinfo">
      {/* decorative gradient blobs */}
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-secondary/20 blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6" aria-label="OrbitNexa Home">
              <img src={logo} alt="OrbitNexa logo" className="w-11 h-11 rounded-xl object-cover shadow-md" />
              <span className="font-display font-extrabold text-2xl tracking-tight">
                <span className="text-background">orbit</span>
                <span className="text-primary">nexa</span>
              </span>
            </Link>

            <p className="text-background/70 mb-6 leading-relaxed">
              Transform your brand with our digital magic! Experts in organic content, branding,
              lead generation and CGI ads. Let’s create your digital success story.
            </p>

            <address className="not-italic space-y-3">
              <a href="tel:+917368083688" className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary" />
                +91 878 931 5794
              </a>
              {/* <a href="tel:+919900012122" className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary" />
                +91 990 001 2122
              </a> */}
              <a href="mailto:info@orbitnexa.in" className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 text-primary" />
                info@orbitnexa.in
              </a>
            </address>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-primary rounded-full" />
            </h3>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="group flex items-center gap-2 text-background/70 hover:text-primary transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 text-primary transition-transform group-hover:translate-x-1" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 relative inline-block">
              Corporate Office
              <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-primary rounded-full" />
            </h3>

            <div className="space-y-6">
              {/* <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <p className="text-background/70 leading-relaxed text-sm">
                  4th Floor Colabspace, Office Space Building 7,<br />
                  19th Main Rd, Sector 4, HSR Layout,<br />
                  Bengaluru, Karnataka 560102
                </p>
              </div> */}

              <div>
                {/* <h4 className="font-display font-semibold mb-3">Registered Office</h4> */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <p className="text-background/70 leading-relaxed text-sm">
                    Vidhan parisad colony,<br />
                    Bhootnath road,<br />
                    Patna, Bihar-800026
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 relative inline-block">
              Newsletter
              <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-primary rounded-full" />
            </h3>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/40 focus-visible:ring-primary pr-10"
                />
                <Send className="w-4 h-4 text-primary absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
              <Button type="submit" variant="gradient" className="w-full">
                SUBSCRIBE
              </Button>
            </form>

            <div className="mt-8">
              <h4 className="font-display font-semibold mb-4">Stay Connected</h4>
              <div className="flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all hover:-translate-y-0.5"
                  >
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm">
              © {new Date().getFullYear()} OrbitNexa. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-background/50 hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-background/50 hover:text-primary transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
