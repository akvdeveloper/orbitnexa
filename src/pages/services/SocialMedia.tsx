import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Users,
  Share2,
  Video,
  BarChart3,
  Heart,
  MessageCircle,
  TrendingUp,
  ArrowRight,
  Check,
  Instagram,
  Facebook,
  Linkedin,
} from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Social Media Management",
    description: "Complete social media management — from strategy to daily posting and community engagement.",
    features: ["Platform Strategy", "Content Calendar", "Daily Posting", "Community Management", "Hashtag Strategy", "Brand Voice Development"],
  },
  {
    icon: Share2,
    title: "Social Media Content Creation",
    description: "Scroll-stopping content designed for engagement — graphics, reels, stories, and carousels.",
    features: ["Post Design", "Story & Reel Creation", "Carousel Graphics", "Video Content", "Copywriting", "Brand Templates"],
  },
  {
    icon: TrendingUp,
    title: "Paid Social Advertising",
    description: "Targeted ad campaigns on Facebook, Instagram, LinkedIn, and more for maximum ROI.",
    features: ["Facebook & Instagram Ads", "LinkedIn Campaigns", "Audience Targeting", "Retargeting Strategies", "Budget Optimization", "Performance Tracking"],
  },
  {
    icon: Heart,
    title: "Influencer Marketing",
    description: "Connect with the right influencers to amplify your brand reach and credibility.",
    features: ["Influencer Research", "Campaign Strategy", "Content Collaboration", "Performance Metrics", "Micro & Macro Influencers", "Contract Negotiation"],
  },
  {
    icon: MessageCircle,
    title: "Community Building",
    description: "Build and nurture an engaged community around your brand across social platforms.",
    features: ["Engagement Strategies", "Comment Management", "DM Responses", "User-Generated Content", "Brand Advocacy", "Crisis Response"],
  },
  {
    icon: BarChart3,
    title: "Social Media Analytics",
    description: "In-depth analytics and reporting to measure performance and optimize strategy.",
    features: ["Performance Reports", "Audience Insights", "Competitor Analysis", "Growth Tracking", "ROI Measurement", "Strategic Recommendations"],
  },
];

const platforms = [
  { icon: Instagram, name: "Instagram", color: "text-primary" },
  { icon: Facebook, name: "Facebook", color: "text-primary" },
  { icon: Linkedin, name: "LinkedIn", color: "text-primary" },
  { icon: Video, name: "YouTube", color: "text-primary" },
];

const SocialMediaPage = () => {
  return (
    <>
      <Helmet>
        <title>Social Media Marketing Services – Management, Ads & Content | OrbitNexa</title>
        <meta name="description" content="Expert social media marketing services including management, content creation, paid advertising, influencer marketing, and analytics. Grow your social presence." />
        <link rel="canonical" href="https://orbitnexa.in/services/social-media" />
      </Helmet>

      <PageLayout>
        {/* Hero */}
        <section className="py-20 lg:py-32 bg-muted relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-6 animate-fade-in">
                <Share2 className="w-4 h-4" />
                Social Media Services
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                Dominate <span className="gradient-text">Social Media</span> Like a Pro
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                We build your social presence, create engaging content, and run campaigns that drive real results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <Button variant="accent" size="xl" asChild>
                  <Link to="/contact">Get a Free Quote <ArrowRight className="w-5 h-5" /></Link>
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <Link to="/portfolio">See Our Work</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Platforms */}
        <section className="py-12 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-muted-foreground mb-8 font-medium">Platforms We Manage</p>
            <div className="flex justify-center gap-12 flex-wrap">
              {platforms.map((platform) => (
                <div key={platform.name} className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <platform.icon className={`w-7 h-7 ${platform.color}`} />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">{platform.name}</span>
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
                Our <span className="gradient-text">Social Media Services</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                End-to-end social media solutions to grow your brand online.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className="group bg-card rounded-2xl p-6 lg:p-8 border border-border hover:border-secondary/30 transition-all duration-300 hover:shadow-xl animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-secondary transition-colors">{service.title}</h3>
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

        {/* CTA */}
        <section className="py-20 lg:py-32 gradient-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Go Viral?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Let's create a social media strategy that puts your brand in the spotlight.
            </p>
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact">Start Your Campaign <ArrowRight className="w-5 h-5" /></Link>
            </Button>
          </div>
        </section>
      </PageLayout>
    </>
  );
};

export default SocialMediaPage;
