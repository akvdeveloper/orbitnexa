import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Code,
  ShoppingCart,
  FileText,
  Globe,
  Monitor,
  ArrowRight,
  Check,
  Zap,
  Shield,
  Rocket,
  Clock,
} from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Frontend Development",
    description: "Fast, interactive websites using cutting-edge technologies like React, Next.js, and modern CSS frameworks.",
    features: ["React & Next.js", "TypeScript Development", "Tailwind CSS Styling", "Animation Libraries", "State Management", "API Integration"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Development",
    description: "Full-featured e-commerce solutions with secure payments, inventory management, and seamless shopping.",
    features: ["Shopify Development", "WooCommerce Setup", "Payment Gateway Integration", "Inventory Management", "Order Processing", "Shipping Integration"],
  },
  {
    icon: FileText,
    title: "CMS Development",
    description: "Custom CMS solutions that give you full control over your content with easy-to-use interfaces.",
    features: ["WordPress Development", "Headless CMS Setup", "Custom Admin Panels", "Content Workflows", "Multi-User Access", "Media Management"],
  },
  {
    icon: Globe,
    title: "Web Application Development",
    description: "Powerful web applications tailored to your business needs — from dashboards to complex SaaS platforms.",
    features: ["Custom Web Apps", "SaaS Platforms", "Admin Dashboards", "User Authentication", "Database Design", "Cloud Deployment"],
  },
  {
    icon: Monitor,
    title: "Website Maintenance",
    description: "Keep your website secure, fast, and up-to-date with our ongoing maintenance and support services.",
    features: ["Regular Updates", "Security Monitoring", "Performance Optimization", "Backup Management", "Bug Fixes", "24/7 Support"],
  },
];

const stats = [
  { icon: Zap, label: "Fast Load Times", value: "< 2s" },
  { icon: Shield, label: "Security First", value: "100%" },
  { icon: Rocket, label: "Uptime Guarantee", value: "99.9%" },
  { icon: Clock, label: "Support Response", value: "< 1hr" },
];

const WebsiteDevelopmentPage = () => {
  return (
    <>
      <Helmet>
        <title>Website Development Services – React, E-commerce & CMS | OrbitNexa</title>
        <meta name="description" content="Expert website development services including frontend development, e-commerce, CMS, web applications, and ongoing maintenance. Modern tech stack for scalable solutions." />
        <link rel="canonical" href="https://orbitnexa.in/services/website-development" />
      </Helmet>

      <PageLayout>
        {/* Hero */}
        <section className="py-20 lg:py-32 bg-muted relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-6 animate-fade-in">
                <Code className="w-4 h-4" />
                Website Development Services
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                Powerful <span className="gradient-text">Web Development</span> Solutions
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                We build fast, scalable, and secure websites using modern technologies that drive business growth.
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

        {/* Stats */}
        <section className="py-12 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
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
                Our <span className="gradient-text">Development Services</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                End-to-end development solutions built with cutting-edge technologies.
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
                    <div className="w-14 h-14 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-5">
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
                    <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-secondary/5 via-primary/5 to-accent/5 border border-border flex items-center justify-center">
                      <service.icon className="w-24 h-24 text-secondary/20" />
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
              Let's Build Something Amazing
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Ready to bring your web project to life? Let's talk about your requirements.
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

export default WebsiteDevelopmentPage;
