import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Website Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    alt: "Modern e-commerce website design with product listings and shopping cart",
  },
  {
    id: 2,
    title: "Tech Startup Branding",
    category: "Branding & Design",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
    alt: "Creative brand identity design for a technology startup",
  },
  {
    id: 3,
    title: "Restaurant Website",
    category: "Website Design",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
    alt: "Elegant restaurant website showcasing menu and ambiance",
  },
  {
    id: 4,
    title: "Fitness App Landing",
    category: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
    alt: "Dynamic fitness application landing page with bold typography",
  },
  {
    id: 5,
    title: "Real Estate Portal",
    category: "Website Development",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
    alt: "Property listing website with modern search functionality",
  },
  {
    id: 6,
    title: "Fashion Brand Identity",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
    alt: "Luxury fashion brand visual identity and packaging design",
  },
];

const Portfolio = () => {
  return (
    <section className="py-20 lg:py-32 bg-background" id="portfolio">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore our latest projects and see how we help brands achieve digital excellence.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs font-medium rounded-full mb-2">
                  {project.category}
                </span>
                <h3 className="font-display text-xl font-semibold text-background mb-2">
                  {project.title}
                </h3>
                <button className="inline-flex items-center gap-2 text-background/80 hover:text-accent transition-colors">
                  View Project
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="gradient" size="lg" asChild>
            <Link to="/portfolio">
              View All Projects
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
