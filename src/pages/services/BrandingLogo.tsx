import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Brush,
  Layers,
  Share2,
  Printer,
  PenTool,
  Presentation,
  Package,
  ArrowRight,
  Check,
} from "lucide-react";

const services = [
  {
    icon: Brush,
    title: "Logo Design",
    description: "Distinctive logos that capture your brand essence — timeless, versatile, and memorable.",
    features: ["Custom Logo Concepts", "Multiple Variations", "Vector Files", "Color & B/W Versions", "Brand Mark Options", "Usage Guidelines"],
  },
  {
    icon: Layers,
    title: "Brand Identity Design",
    description: "Comprehensive brand identity packages that tell your story through a cohesive visual system.",
    features: ["Brand Strategy", "Visual Identity System", "Color Palette", "Typography Selection", "Brand Guidelines", "Asset Library"],
  },
  {
    icon: Share2,
    title: "Social Media Graphics",
    description: "Scroll-stopping social media graphics that boost engagement across all platforms.",
    features: ["Post Templates", "Story Designs", "Cover Images", "Profile Graphics", "Carousel Designs", "Reusable Templates"],
  },
  {
    icon: Printer,
    title: "Marketing Collateral",
    description: "Professional print and digital marketing materials — business cards, brochures, flyers, and more.",
    features: ["Business Cards", "Brochures & Flyers", "Posters & Banners", "Presentation Decks", "Letterheads", "Packaging Design"],
  },
  {
    icon: PenTool,
    title: "Custom Illustration",
    description: "Bespoke illustrations that bring your brand to life — from icons to complex artwork.",
    features: ["Custom Icons", "Character Design", "Infographics", "Editorial Illustration", "Pattern Design", "Vector Artwork"],
  },
  {
    icon: Presentation,
    title: "Presentation Design",
    description: "Professional presentations that captivate audiences and communicate your message clearly.",
    features: ["Pitch Deck Design", "Corporate Presentations", "Investor Decks", "Sales Presentations", "Template Creation", "Animation & Transitions"],
  },
  {
    icon: Package,
    title: "Packaging Design",
    description: "Eye-catching packaging that stands out on shelves and creates memorable unboxing experiences.",
    features: ["Box & Label Design", "Dieline Creation", "Material Selection", "Print-Ready Files", "Mockup Creation", "Sustainable Options"],
  },
];

const process = [
  { step: "01", title: "Discovery", desc: "Understanding your brand values, audience, and competitive landscape." },
  { step: "02", title: "Concept", desc: "Developing multiple creative directions based on research insights." },
  { step: "03", title: "Refine", desc: "Iterating on the chosen direction until it's pixel-perfect." },
  { step: "04", title: "Deliver", desc: "Final assets in all formats with complete brand guidelines." },
];

const BrandingLogoPage = () => {
  return (
    <>
      <Helmet>
        <title>Branding & Logo Design Services – Brand Identity & Graphics | OrbitNexa</title>
        <meta name="description" content="Professional branding and logo design services including brand identity, social media graphics, marketing collateral, illustrations, and packaging design." />
        <link rel="canonical" href="https://orbitnexa.in/services/branding-logo" />
      </Helmet>

      <PageLayout>
        {/* Hero */}
        <section className="py-20 lg:py-32 bg-muted relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6 animate-fade-in">
                <Brush className="w-4 h-4" />
                Branding & Logo Design
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                Build a <span className="gradient-text">Brand</span> That Stands Out
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                From logos to complete brand identity systems, we create visuals that make your brand unforgettable.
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

        {/* Services */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Our <span className="gradient-text">Design Services</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Complete branding and graphic design solutions for businesses of all sizes.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className="group bg-card rounded-2xl p-6 lg:p-8 border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-5">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                    {service.features.length > 4 && (
                      <li className="text-sm text-muted-foreground pl-6">+{service.features.length - 4} more...</li>
                    )}
                  </ul>
                  <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all duration-200">
                    Get Started <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 lg:py-28 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Our <span className="gradient-text">Creative Process</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((item, index) => (
                <div key={item.step} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="text-6xl font-display font-bold gradient-text opacity-30 mb-4">{item.step}</div>
                  <h3 className="font-display text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 gradient-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Build Your Brand?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Let's create a visual identity that sets you apart from the competition.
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

export default BrandingLogoPage;
