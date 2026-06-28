import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Palette, 
  Code, 
  Brush, 
  Search, 
  Share2,
  ArrowRight 
} from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Website Design",
    description: "UI/UX design, responsive layouts, landing pages, and e-commerce designs that captivate and convert.",
    color: "primary",
  },
  {
    icon: Code,
    title: "Website Development",
    description: "Fast, scalable websites with React, e-commerce solutions, CMS integration, and web applications.",
    color: "secondary",
  },
  {
    icon: Brush,
    title: "Graphic Design",
    description: "Logo design, brand identity, social media graphics, marketing collateral, and custom illustrations.",
    color: "accent",
  },
  {
    icon: Search,
    title: "SEO Services",
    description: "Technical SEO audits, keyword research, on-page optimization, and local SEO to boost rankings.",
    color: "primary",
  },
  {
    icon: Share2,
    title: "Digital Marketing",
    description: "PPC advertising, social media marketing, email campaigns, content marketing, and analytics.",
    color: "secondary",
  },
];

const Services = () => {
  return (
    <section className="py-20 lg:py-32 bg-muted" id="services">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive digital solutions to help your business thrive in the digital landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group bg-card rounded-2xl p-8 card-hover border border-border animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${
                  service.color === "primary"
                    ? "bg-primary/10 text-primary"
                    : service.color === "secondary"
                    ? "bg-secondary/10 text-secondary"
                    : "bg-accent/10 text-accent"
                }`}
              >
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-200"
              >
                Learn more
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="gradient" size="lg" asChild>
            <Link to="/services">
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
