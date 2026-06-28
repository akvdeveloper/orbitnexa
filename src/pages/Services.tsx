import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Palette,
  Code,
  Brush,
  Search,
  Share2,
  ArrowRight,
  Check,
  Globe,
  ShoppingCart,
  Smartphone,
  Zap,
  Mail,
  Video,
  PenTool,
  FileText,
  BarChart3,
  Megaphone,
  Users,
  MousePointer,
  Layers,
  LayoutTemplate,
  Monitor,
  Package,
  Printer,
  Presentation,
} from "lucide-react";

// Website Design Services
const websiteDesignServices = [
  {
    id: "ui-ux-design",
    icon: Palette,
    title: "UI/UX Design",
    subtitle: "User-Centered Interface Design",
    description:
      "We craft intuitive, visually stunning interfaces that delight users and drive engagement. Our design process combines aesthetics with functionality for maximum impact.",
    features: [
      "User Research & Personas",
      "Wireframing & Prototyping",
      "Visual Design & Mockups",
      "Interaction Design",
      "Usability Testing",
      "Design System Creation",
    ],
  },
  {
    id: "responsive-design",
    icon: Smartphone,
    title: "Responsive Web Design",
    subtitle: "Mobile-First Design Approach",
    description:
      "Beautiful, adaptive designs that work flawlessly across all devices. From smartphones to desktops, your website will look perfect everywhere.",
    features: [
      "Mobile-First Strategy",
      "Cross-Device Compatibility",
      "Touch-Friendly Interfaces",
      "Fluid Grid Layouts",
      "Responsive Images",
      "Performance Optimization",
    ],
  },
  {
    id: "landing-page-design",
    icon: LayoutTemplate,
    title: "Landing Page Design",
    subtitle: "High-Converting Page Design",
    description:
      "Strategic landing page designs focused on conversions. We create compelling pages that turn visitors into customers with clear CTAs and persuasive layouts.",
    features: [
      "Conversion-Focused Design",
      "A/B Testing Ready",
      "Clear Call-to-Actions",
      "Lead Capture Forms",
      "Trust Indicators",
      "Speed Optimized",
    ],
  },
  {
    id: "ecommerce-design",
    icon: ShoppingCart,
    title: "E-commerce Website Design",
    subtitle: "Online Store Design & UX",
    description:
      "Stunning e-commerce designs that drive sales. We create seamless shopping experiences with intuitive navigation and checkout flows.",
    features: [
      "Product Page Design",
      "Shopping Cart UX",
      "Checkout Optimization",
      "Category Layouts",
      "Filter & Search UI",
      "Mobile Shopping Experience",
    ],
  },
  {
    id: "website-redesign",
    icon: Zap,
    title: "Website Redesign",
    subtitle: "Modern Website Transformation",
    description:
      "Transform your outdated website into a modern, high-performing digital asset. We redesign with purpose, improving aesthetics and functionality.",
    features: [
      "Current Site Audit",
      "Modern Design Trends",
      "Improved Navigation",
      "Better User Experience",
      "Brand Refresh",
      "SEO Preservation",
    ],
  },
];

// Website Development Services
const websiteDevelopmentServices = [
  {
    id: "frontend-development",
    icon: Code,
    title: "Frontend Development",
    subtitle: "Modern Web Technologies",
    description:
      "We build fast, interactive websites using cutting-edge technologies like React, Next.js, and modern CSS frameworks for optimal performance.",
    features: [
      "React & Next.js",
      "TypeScript Development",
      "Tailwind CSS Styling",
      "Animation Libraries",
      "State Management",
      "API Integration",
    ],
  },
  {
    id: "ecommerce-development",
    icon: ShoppingCart,
    title: "E-commerce Development",
    subtitle: "Online Store Solutions",
    description:
      "Full-featured e-commerce solutions with secure payments, inventory management, and seamless shopping experiences.",
    features: [
      "Shopify Development",
      "WooCommerce Setup",
      "Payment Gateway Integration",
      "Inventory Management",
      "Order Processing",
      "Shipping Integration",
    ],
  },
  {
    id: "cms-development",
    icon: FileText,
    title: "CMS Development",
    subtitle: "Content Management Solutions",
    description:
      "Custom CMS solutions that give you full control over your content. Easy-to-use interfaces for managing your website without technical knowledge.",
    features: [
      "WordPress Development",
      "Headless CMS Setup",
      "Custom Admin Panels",
      "Content Workflows",
      "Multi-User Access",
      "Media Management",
    ],
  },
  {
    id: "web-app-development",
    icon: Globe,
    title: "Web Application Development",
    subtitle: "Custom Web Applications",
    description:
      "Powerful web applications tailored to your business needs. From dashboards to complex platforms, we build scalable solutions.",
    features: [
      "Custom Web Apps",
      "SaaS Platforms",
      "Admin Dashboards",
      "User Authentication",
      "Database Design",
      "Cloud Deployment",
    ],
  },
  {
    id: "website-maintenance",
    icon: Monitor,
    title: "Website Maintenance",
    subtitle: "Ongoing Support & Updates",
    description:
      "Keep your website secure, fast, and up-to-date with our maintenance services. We handle updates, backups, and security monitoring.",
    features: [
      "Regular Updates",
      "Security Monitoring",
      "Performance Optimization",
      "Backup Management",
      "Bug Fixes",
      "24/7 Support",
    ],
  },
];

// Graphic Design Services
const graphicDesignServices = [
  {
    id: "logo-design",
    icon: Brush,
    title: "Logo Design",
    subtitle: "Memorable Brand Marks",
    description:
      "Distinctive logos that capture your brand essence. We create timeless, versatile logos that work across all applications.",
    features: [
      "Custom Logo Concepts",
      "Multiple Variations",
      "Vector Files",
      "Color & B/W Versions",
      "Brand Mark Options",
      "Usage Guidelines",
    ],
  },
  {
    id: "brand-identity",
    icon: Layers,
    title: "Brand Identity Design",
    subtitle: "Complete Visual Identity",
    description:
      "Comprehensive brand identity packages that tell your story. From logo to color palette, we create cohesive visual systems.",
    features: [
      "Brand Strategy",
      "Visual Identity System",
      "Color Palette",
      "Typography Selection",
      "Brand Guidelines",
      "Asset Library",
    ],
  },
  {
    id: "social-media-graphics",
    icon: Share2,
    title: "Social Media Graphics",
    subtitle: "Engaging Social Content",
    description:
      "Scroll-stopping social media graphics that boost engagement. Custom templates, posts, stories, and cover designs for all platforms.",
    features: [
      "Post Templates",
      "Story Designs",
      "Cover Images",
      "Profile Graphics",
      "Carousel Designs",
      "Reusable Templates",
    ],
  },
  {
    id: "marketing-collateral",
    icon: Printer,
    title: "Marketing Collateral",
    subtitle: "Print & Digital Materials",
    description:
      "Professional marketing materials that make an impact. Business cards, brochures, flyers, and more designed to impress.",
    features: [
      "Business Cards",
      "Brochures & Flyers",
      "Posters & Banners",
      "Presentation Decks",
      "Letterheads",
      "Packaging Design",
    ],
  },
  {
    id: "illustration",
    icon: PenTool,
    title: "Custom Illustration",
    subtitle: "Unique Visual Art",
    description:
      "Bespoke illustrations that bring your brand to life. From icons to complex artwork, we create visuals that stand out.",
    features: [
      "Custom Icons",
      "Character Design",
      "Infographics",
      "Editorial Illustration",
      "Pattern Design",
      "Vector Artwork",
    ],
  },
  {
    id: "presentation-design",
    icon: Presentation,
    title: "Presentation Design",
    subtitle: "Impactful Pitch Decks",
    description:
      "Professional presentations that captivate audiences. We design slides that communicate clearly and leave lasting impressions.",
    features: [
      "Pitch Deck Design",
      "Corporate Presentations",
      "Investor Decks",
      "Sales Presentations",
      "Template Creation",
      "Animation & Transitions",
    ],
  },
  {
    id: "packaging-design",
    icon: Package,
    title: "Packaging Design",
    subtitle: "Product Packaging Solutions",
    description:
      "Eye-catching packaging that sells. We design packaging that stands out on shelves and creates memorable unboxing experiences.",
    features: [
      "Box & Label Design",
      "Dieline Creation",
      "Material Selection",
      "Print-Ready Files",
      "Mockup Creation",
      "Sustainable Options",
    ],
  },
];

// Digital Marketing Services
const digitalMarketingServices = [
  {
    id: "seo",
    icon: Search,
    title: "Search Engine Optimization (SEO)",
    subtitle: "Improve Your Search Rankings",
    description:
      "Data-driven SEO strategies that boost your visibility in search results. We optimize your site for maximum organic traffic and conversions.",
    features: [
      "Technical SEO Audit",
      "Keyword Research",
      "On-Page Optimization",
      "Link Building",
      "Local SEO",
      "SEO Reporting",
    ],
  },
  {
    id: "ppc-advertising",
    icon: MousePointer,
    title: "PPC Advertising",
    subtitle: "Paid Search & Display Ads",
    description:
      "Results-driven pay-per-click campaigns that maximize ROI. From Google Ads to social media advertising, we manage campaigns that convert.",
    features: [
      "Google Ads Management",
      "Facebook & Instagram Ads",
      "LinkedIn Advertising",
      "Remarketing Campaigns",
      "Landing Page Optimization",
      "Conversion Tracking",
    ],
  },
  {
    id: "social-media-marketing",
    icon: Users,
    title: "Social Media Marketing",
    subtitle: "Build Your Social Presence",
    description:
      "Strategic social media management that builds brand awareness and community. We create content that engages and converts.",
    features: [
      "Platform Strategy",
      "Content Creation",
      "Community Management",
      "Influencer Outreach",
      "Social Analytics",
      "Paid Social Campaigns",
    ],
  },
  {
    id: "content-marketing",
    icon: FileText,
    title: "Content Marketing",
    subtitle: "Strategic Content Creation",
    description:
      "Compelling content that attracts, engages, and converts. From blog posts to whitepapers, we create content that drives results.",
    features: [
      "Content Strategy",
      "Blog Writing",
      "Copywriting",
      "Video Scripts",
      "Ebooks & Guides",
      "Content Calendar",
    ],
  },
  {
    id: "email-marketing",
    icon: Mail,
    title: "Email Marketing",
    subtitle: "Effective Email Campaigns",
    description:
      "Email campaigns that nurture leads and drive sales. From newsletters to automated sequences, we create emails that get opened and clicked.",
    features: [
      "Email Strategy",
      "Template Design",
      "Automation Workflows",
      "A/B Testing",
      "List Management",
      "Performance Analytics",
    ],
  },
  {
    id: "video-marketing",
    icon: Video,
    title: "Video Marketing",
    subtitle: "Engaging Video Content",
    description:
      "Video content that captures attention and tells your story. From promotional videos to social content, we create videos that perform.",
    features: [
      "Video Strategy",
      "Script Writing",
      "Video Production",
      "Motion Graphics",
      "Video SEO",
      "Platform Optimization",
    ],
  },
  {
    id: "analytics-reporting",
    icon: BarChart3,
    title: "Analytics & Reporting",
    subtitle: "Data-Driven Insights",
    description:
      "Comprehensive analytics that reveal what's working. We track, measure, and report on all your digital marketing efforts.",
    features: [
      "Google Analytics Setup",
      "Dashboard Creation",
      "KPI Tracking",
      "Monthly Reports",
      "Conversion Analysis",
      "Competitor Analysis",
    ],
  },
  {
    id: "reputation-management",
    icon: Megaphone,
    title: "Online Reputation Management",
    subtitle: "Protect Your Brand Image",
    description:
      "Proactive reputation management that builds trust. We monitor, manage, and enhance your online reputation across all platforms.",
    features: [
      "Review Management",
      "Brand Monitoring",
      "Crisis Management",
      "Review Generation",
      "Social Listening",
      "PR Outreach",
    ],
  },
];

const serviceCategories = [
  {
    title: "Website Design",
    description: "Beautiful, user-centric designs that captivate and convert",
    services: websiteDesignServices,
    color: "primary",
  },
  {
    title: "Website Development",
    description: "Fast, scalable websites built with modern technologies",
    services: websiteDevelopmentServices,
    color: "secondary",
  },
  {
    title: "Graphic Design",
    description: "Stunning visuals that elevate your brand identity",
    services: graphicDesignServices,
    color: "accent",
  },
  {
    title: "Digital Marketing",
    description: "Data-driven strategies that drive growth and ROI",
    services: digitalMarketingServices,
    color: "primary",
  },
];

const ServicesPage = () => {
  return (
    <>
      <Helmet>
        <title>Services – Web Design, Development, SEO & Branding | OrbitNexa</title>
        <meta
          name="description"
          content="Explore our comprehensive digital services including website design, web development, branding, SEO, digital marketing, and social media management. Get results-driven solutions."
        />
        <meta
          name="keywords"
          content="website design services, web development, branding, logo design, SEO services, digital marketing, social media marketing"
        />
        <link rel="canonical" href="https://orbitnexa.in/services" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Services – Web Design, Development, SEO & Branding" />
        <meta
          property="og:description"
          content="Comprehensive digital services to transform your online presence. Website design, development, SEO, and more."
        />
      </Helmet>

      <PageLayout>
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-muted relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-secondary/10 blur-3xl" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                Our <span className="gradient-text">Services</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                Comprehensive digital solutions to help your business thrive online. From stunning websites to powerful marketing strategies.
              </p>
            </div>
          </div>
        </section>

        {/* Service Categories */}
        {serviceCategories.map((category, categoryIndex) => (
          <section
            key={category.title}
            className={`py-20 lg:py-24 ${categoryIndex % 2 === 1 ? "bg-muted" : ""}`}
            id={category.title.toLowerCase().replace(/\s+/g, "-")}
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              {/* Category Header */}
              <div className="max-w-3xl mx-auto text-center mb-16">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 animate-fade-in-up">
                  <span className="gradient-text">{category.title}</span>
                </h2>
                <p className="text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                  {category.description}
                </p>
              </div>

              {/* Services Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {category.services.map((service, serviceIndex) => (
                  <article
                    key={service.id}
                    id={service.id}
                    className="group bg-card rounded-2xl p-6 lg:p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up"
                    style={{ animationDelay: `${serviceIndex * 0.05}s` }}
                  >
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 ${
                        category.color === "primary"
                          ? "bg-primary/10 text-primary"
                          : category.color === "secondary"
                          ? "bg-secondary/10 text-secondary"
                          : "bg-accent/10 text-accent"
                      }`}
                    >
                      <service.icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {service.subtitle}
                    </p>
                    <p className="text-muted-foreground text-sm mb-5 line-clamp-3">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.slice(0, 4).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm"
                        >
                          <Check className="w-4 h-4 text-accent flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                      {service.features.length > 4 && (
                        <li className="text-sm text-muted-foreground pl-6">
                          +{service.features.length - 4} more...
                        </li>
                      )}
                    </ul>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all duration-200"
                    >
                      Get Started
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Process Section */}
        <section className="py-20 lg:py-32 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Our <span className="gradient-text">Process</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A streamlined approach to delivering exceptional results.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Discovery", desc: "Understanding your goals, audience, and requirements" },
                { step: "02", title: "Strategy", desc: "Crafting a tailored plan for maximum impact" },
                { step: "03", title: "Execution", desc: "Bringing your vision to life with precision" },
                { step: "04", title: "Launch & Optimize", desc: "Deploying and continuously improving" },
              ].map((item, index) => (
                <article
                  key={item.step}
                  className="relative animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-6xl font-display font-bold gradient-text opacity-30 mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 gradient-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can help you achieve your business goals.
            </p>
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>
      </PageLayout>
    </>
  );
};

export default ServicesPage;
