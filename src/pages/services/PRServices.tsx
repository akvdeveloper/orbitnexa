import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { Megaphone, Newspaper, Mic, Users, Globe, TrendingUp, Award, Shield, Eye, Sparkles } from "lucide-react";

const PRServicesPage = () => (
  <ServicePageTemplate
    metaTitle="PR Services – Public Relations & Brand Reputation | OrbitNexa"
    metaDescription="Strategic PR services to build credibility, manage reputation, and amplify your brand story across media, press, and influencer channels."
    canonicalPath="/services/pr-services"
    badgeIcon={Megaphone}
    badgeText="PR Services"
    heroTitle={<>Powerful <span className="gradient-text">PR Services</span> That Build Trust</>}
    heroSubtitle="From press releases to media outreach, we shape narratives that earn attention and build lasting credibility for your brand."
    servicesSectionTitle={<>Our <span className="gradient-text">PR Solutions</span></>}
    servicesSectionSubtitle="End-to-end public relations to grow your brand authority and visibility."
    services={[
      // { icon: Newspaper, title: "Press Release & Media Outreach", description: "Craft compelling press releases and distribute them to top-tier publications and journalists.", features: ["Press release writing", "Media list curation", "Journalist outreach", "Story pitching", "Coverage tracking", "Newsroom setup"] },
      { icon: Mic, title: "Influencer & Celebrity PR", description: "Connect your brand with the right voices to drive authentic awareness and reach.", features: ["Influencer scouting", "Campaign strategy", "Contract negotiation", "Content briefs", "Performance reports", "Long-term partnerships"] },
      { icon: Shield, title: "Reputation Management", description: "Protect and strengthen your brand image with proactive monitoring and crisis response.", features: ["Online reputation audits", "Review management", "Crisis communication", "Sentiment monitoring", "Wikipedia management", "Brand protection"] },
      { icon: Globe, title: "Digital PR & Brand Building", description: "Earn high-authority backlinks and digital mentions that improve SEO and trust.", features: ["Thought leadership", "Guest posting", "Podcast PR", "Award nominations", "Founder branding", "Story-led campaigns"] },
    ]}
    whyChooseTitle={<>Why Brands Trust <span className="gradient-text">OrbitNexa PR</span></>}
    whyChoose={[
      { icon: Users, title: "Strong Media Network", desc: "Direct relationships with leading journalists and publications." },
      { icon: TrendingUp, title: "Measurable Impact", desc: "Transparent reporting on coverage, reach and sentiment." },
      { icon: Award, title: "Award-Winning Stories", desc: "Storytelling that resonates with media and audiences." },
      { icon: Eye, title: "24/7 Monitoring", desc: "We protect your brand image around the clock." },
    ]}
    ctaTitle="Ready to Own the Headlines?"
    ctaSubtitle="Let's craft a PR strategy that earns the right attention for your brand."
  />
);
export default PRServicesPage;
