import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Palette,
  Smartphone,
  LayoutTemplate,
  ShoppingCart,
  Zap,
  ArrowRight,
  Check,
  Sparkles,
  Eye,
  Layers,
} from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Intuitive, visually stunning interfaces that delight users and drive engagement through research-driven design.",
    features: ["User Research & Personas", "Wireframing & Prototyping", "Visual Design & Mockups", "Interaction Design", "Usability Testing", "Design System Creation"],
  },
  {
    icon: Smartphone,
    title: "Responsive Web Design",
    description: "Beautiful, adaptive designs that work flawlessly across all devices — from smartphones to desktops.",
    features: ["Mobile-First Strategy", "Cross-Device Compatibility", "Touch-Friendly Interfaces", "Fluid Grid Layouts", "Responsive Images", "Performance Optimization"],
  },
  {
    icon: LayoutTemplate,
    title: "Landing Page Design",
    description: "Strategic landing page designs focused on conversions with clear CTAs and persuasive layouts.",
    features: ["Conversion-Focused Design", "A/B Testing Ready", "Clear Call-to-Actions", "Lead Capture Forms", "Trust Indicators", "Speed Optimized"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Website Design",
    description: "Stunning e-commerce designs that drive sales with seamless shopping experiences and intuitive navigation.",
    features: ["Product Page Design", "Shopping Cart UX", "Checkout Optimization", "Category Layouts", "Filter & Search UI", "Mobile Shopping Experience"],
  },
  {
    icon: Zap,
    title: "Website Redesign",
    description: "Transform your outdated website into a modern, high-performing digital asset with improved aesthetics and functionality.",
    features: ["Current Site Audit", "Modern Design Trends", "Improved Navigation", "Better User Experience", "Brand Refresh", "SEO Preservation"],
  },
];

const whyChoose = [
  { icon: Sparkles, title: "Pixel-Perfect Design", desc: "Every element is crafted with precision and attention to detail." },
  { icon: Eye, title: "User-Centric Approach", desc: "Designs grounded in user research and behavioral insights." },
  { icon: Layers, title: "Scalable Systems", desc: "Design systems that grow with your brand and product." },
  { icon: Palette, title: "Brand Consistency", desc: "Cohesive visual language across all touchpoints." },
];

const WebsiteDesignPage = () => {
  return (
    <>
      <Helmet>
        <title>Website Design Services – UI/UX, Responsive & E-commerce Design | OrbitNexa</title>
        <meta name="description" content="Professional website design services including UI/UX design, responsive web design, landing pages, e-commerce design, and website redesign. Get stunning designs that convert." />
        <link rel="canonical" href="https://orbitnexa.in/services/website-design" />
      </Helmet>

      <PageLayout>
        {/* Hero */}
        <section className="py-20 lg:py-32 bg-muted relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
                <Palette className="w-4 h-4" />
                Website Design Services
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                Stunning <span className="gradient-text">Website Designs</span> That Convert
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                We create beautiful, user-centric website designs that captivate your audience and drive real business results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <Button variant="accent" size="xl" asChild>
                  <Link to="/contact">Get a Free Quote <ArrowRight className="w-5 h-5" /></Link>
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <Link to="/portfolio">View Our Work</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Our <span className="gradient-text">Design Services</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From concept to completion, we deliver designs that stand out and perform.
              </p>
            </div>

            <div className="space-y-16">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center animate-fade-in-up ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-1">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                      <service.icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 text-lg">{service.description}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-accent flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-200"
                    >
                      Get Started <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="flex-1 w-full">
                    <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border border-border flex items-center justify-center">
                      <service.icon className="w-24 h-24 text-primary/20" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 lg:py-28 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Why Choose <span className="gradient-text">Our Design Team</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyChoose.map((item, index) => (
                <div key={item.title} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-16 h-16 rounded-2xl gradient-bg text-primary-foreground flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 gradient-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Transform Your Website?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Let's create a website design that makes your brand unforgettable.
            </p>
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact">Start Your Project <ArrowRight className="w-5 h-5" /></Link>
            </Button>
          </div>
        </section>
      </PageLayout>
    </>
  );
};

export default WebsiteDesignPage;
