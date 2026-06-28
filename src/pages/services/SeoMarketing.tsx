import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Search,
  MousePointer,
  FileText,
  Mail,
  Video,
  BarChart3,
  Megaphone,
  ArrowRight,
  Check,
  TrendingUp,
  Target,
  Award,
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Search Engine Optimization (SEO)",
    description: "Data-driven SEO strategies that boost your visibility and drive organic traffic.",
    features: ["Technical SEO Audit", "Keyword Research", "On-Page Optimization", "Link Building", "Local SEO", "SEO Reporting"],
  },
  {
    icon: MousePointer,
    title: "PPC Advertising",
    description: "Results-driven pay-per-click campaigns that maximize ROI across Google & social platforms.",
    features: ["Google Ads Management", "Facebook & Instagram Ads", "LinkedIn Advertising", "Remarketing Campaigns", "Landing Page Optimization", "Conversion Tracking"],
  },
  {
    icon: FileText,
    title: "Content Marketing",
    description: "Compelling content that attracts, engages, and converts — from blog posts to whitepapers.",
    features: ["Content Strategy", "Blog Writing", "Copywriting", "Video Scripts", "Ebooks & Guides", "Content Calendar"],
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description: "Email campaigns that nurture leads and drive sales with automated sequences and newsletters.",
    features: ["Email Strategy", "Template Design", "Automation Workflows", "A/B Testing", "List Management", "Performance Analytics"],
  },
  {
    icon: Video,
    title: "Video Marketing",
    description: "Video content that captures attention and tells your brand story across all platforms.",
    features: ["Video Strategy", "Script Writing", "Video Production", "Motion Graphics", "Video SEO", "Platform Optimization"],
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "Comprehensive analytics that reveal what's working and guide data-driven decisions.",
    features: ["Google Analytics Setup", "Dashboard Creation", "KPI Tracking", "Monthly Reports", "Conversion Analysis", "Competitor Analysis"],
  },
  {
    icon: Megaphone,
    title: "Online Reputation Management",
    description: "Proactive reputation management that builds trust and enhances your brand image online.",
    features: ["Review Management", "Brand Monitoring", "Crisis Management", "Review Generation", "Social Listening", "PR Outreach"],
  },
];

const results = [
  { icon: TrendingUp, value: "300%", label: "Average Traffic Increase" },
  { icon: Target, value: "85%", label: "Client Retention Rate" },
  { icon: Award, value: "150+", label: "Campaigns Delivered" },
  { icon: BarChart3, value: "5x", label: "Average ROI" },
];

const SeoMarketingPage = () => {
  return (
    <>
      <Helmet>
        <title>SEO & Digital Marketing Services – PPC, Content & Email Marketing | OrbitNexa</title>
        <meta name="description" content="Comprehensive SEO and digital marketing services including PPC advertising, content marketing, email campaigns, video marketing, and analytics. Drive growth and ROI." />
        <link rel="canonical" href="https://orbitnexa.in/services/seo-marketing" />
      </Helmet>

      <PageLayout>
        {/* Hero */}
        <section className="py-20 lg:py-32 bg-muted relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
                <Search className="w-4 h-4" />
                SEO & Digital Marketing
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                Grow Your Business with <span className="gradient-text">Digital Marketing</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                Data-driven marketing strategies that increase visibility, drive traffic, and convert visitors into customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <Button variant="accent" size="xl" asChild>
                  <Link to="/contact">Get a Free Audit <ArrowRight className="w-5 h-5" /></Link>
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <Link to="/portfolio">See Results</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-12 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {results.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="font-display text-2xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Our <span className="gradient-text">Marketing Services</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Full-funnel marketing solutions to accelerate your growth.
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
                    <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-200">
                      Get Started <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="flex-1 w-full">
                    <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 border border-border flex items-center justify-center">
                      <service.icon className="w-24 h-24 text-primary/20" />
                    </div>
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
              Ready to Dominate Search Results?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Get a free SEO audit and discover how we can grow your online presence.
            </p>
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact">Get Free SEO Audit <ArrowRight className="w-5 h-5" /></Link>
            </Button>
          </div>
        </section>
      </PageLayout>
    </>
  );
};

export default SeoMarketingPage;
