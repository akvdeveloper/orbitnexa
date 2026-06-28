import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Check, LucideIcon, Sparkles } from "lucide-react";

export interface ServiceFeature {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export interface WhyChooseItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface ServicePageTemplateProps {
  // SEO
  metaTitle: string;
  metaDescription: string;
  canonicalPath: string;
  // Hero
  badgeIcon: LucideIcon;
  badgeText: string;
  heroTitle: React.ReactNode;
  heroSubtitle: string;
  // Content
  services: ServiceFeature[];
  whyChoose: WhyChooseItem[];
  whyChooseTitle: React.ReactNode;
  servicesSectionTitle: React.ReactNode;
  servicesSectionSubtitle: string;
  ctaTitle: string;
  ctaSubtitle: string;
}

const ServicePageTemplate = ({
  metaTitle,
  metaDescription,
  canonicalPath,
  badgeIcon: BadgeIcon,
  badgeText,
  heroTitle,
  heroSubtitle,
  services,
  whyChoose,
  whyChooseTitle,
  servicesSectionTitle,
  servicesSectionSubtitle,
  ctaTitle,
  ctaSubtitle,
}: ServicePageTemplateProps) => {
  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={`https://orbitnexa.in${canonicalPath}`} />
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
                <BadgeIcon className="w-4 h-4" />
                {badgeText}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                {heroTitle}
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                {heroSubtitle}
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
                {servicesSectionTitle}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {servicesSectionSubtitle}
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

        {/* Why Choose */}
        <section className="py-20 lg:py-28 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                {whyChooseTitle}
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
              {ctaTitle}
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              {ctaSubtitle}
            </p>
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact">
                Start Your Project <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <div className="mt-6 inline-flex items-center gap-2 text-primary-foreground/70 text-sm justify-center">
              <Sparkles className="w-4 h-4" />
              Free consultation • No commitment
            </div>
          </div>
        </section>
      </PageLayout>
    </>
  );
};

export default ServicePageTemplate;
