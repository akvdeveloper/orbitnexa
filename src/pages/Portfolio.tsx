import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight } from "lucide-react";
import { useState } from "react";

const categories = ["All", "Website Design", "Development", "Branding", "UI/UX"];

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Development",
    description: "A modern e-commerce platform with seamless checkout experience",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    alt: "Modern e-commerce website design showcasing product catalog and shopping features",
  },
  {
    id: 2,
    title: "Tech Startup Branding",
    category: "Branding",
    description: "Complete brand identity for an emerging tech company",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
    alt: "Creative brand identity design including logo and color palette for tech startup",
  },
  {
    id: 3,
    title: "Restaurant Website",
    category: "Website Design",
    description: "Elegant website showcasing menu and reservations",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
    alt: "Elegant restaurant website design featuring menu and ambiance photography",
  },
  {
    id: 4,
    title: "Fitness App Landing",
    category: "UI/UX",
    description: "Dynamic landing page for a fitness application",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
    alt: "Dynamic fitness app landing page with bold typography and energetic design",
  },
  {
    id: 5,
    title: "Real Estate Portal",
    category: "Development",
    description: "Property listing website with advanced search",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
    alt: "Real estate portal website with property listings and search functionality",
  },
  {
    id: 6,
    title: "Fashion Brand Identity",
    category: "Branding",
    description: "Luxury fashion brand visual identity",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
    alt: "Luxury fashion brand identity including packaging and visual elements",
  },
  {
    id: 7,
    title: "SaaS Dashboard",
    category: "UI/UX",
    description: "Intuitive dashboard for a SaaS product",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    alt: "Clean SaaS dashboard design with data visualization and analytics",
  },
  {
    id: 8,
    title: "Coffee Shop Website",
    category: "Website Design",
    description: "Warm and inviting website for a local coffee shop",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop",
    alt: "Cozy coffee shop website design featuring products and atmosphere",
  },
  {
    id: 9,
    title: "Healthcare Portal",
    category: "Development",
    description: "Patient management and appointment system",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    alt: "Healthcare portal website for patient management and appointments",
  },
];

const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>Portfolio – Our Web Design & Development Projects | OrbitNexa</title>
        <meta
          name="description"
          content="Explore our portfolio of website design, web development, and branding projects. See how we've helped businesses transform their digital presence."
        />
        <meta
          name="keywords"
          content="web design portfolio, development projects, branding work, case studies, creative agency portfolio"
        />
        <link rel="canonical" href="https://orbitnexa.in/portfolio" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Portfolio – Our Web Design & Development Projects" />
        <meta
          property="og:description"
          content="See our latest work in website design, development, and branding. Real projects, real results."
        />
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-muted relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-secondary/10 blur-3xl" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                Our <span className="gradient-text">Portfolio</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                Explore our latest projects and see how we help brands achieve digital excellence through design and development.
              </p>
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeCategory === category
                      ? "gradient-bg text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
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
                    <h2 className="font-display text-xl font-semibold text-background mb-1">
                      {project.title}
                    </h2>
                    <p className="text-background/70 text-sm mb-3">
                      {project.description}
                    </p>
                    <button className="inline-flex items-center gap-2 text-background/80 hover:text-accent transition-colors text-sm">
                      View Project
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 gradient-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Like What You See?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Let's create something amazing together. Your project could be our next showcase.
            </p>
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact">
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default PortfolioPage;
