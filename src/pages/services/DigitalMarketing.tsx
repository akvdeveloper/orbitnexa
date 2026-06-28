import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { Rocket, Mail, Share2, Search, BarChart3, Target, Zap, Users, TrendingUp, Award } from "lucide-react";

const DigitalMarketingPage = () => (
  <ServicePageTemplate
    metaTitle="Digital Marketing Services – Grow Your Brand Online | OrbitNexa"
    metaDescription="Full-stack digital marketing services including SEO, social media, email, content and paid media to grow traffic, leads and revenue."
    canonicalPath="/services/digital-marketing"
    badgeIcon={Rocket}
    badgeText="Digital Marketing"
    heroTitle={<>Full-Funnel <span className="gradient-text">Digital Marketing</span> That Scales</>}
    heroSubtitle="From organic growth to paid acquisition, we build marketing engines that drive consistent leads, sales and brand authority."
    servicesSectionTitle={<>Our <span className="gradient-text">Marketing Services</span></>}
    servicesSectionSubtitle="Integrated channels working together to grow your business faster."
    services={[
      { icon: Search, title: "SEO & Content Marketing", description: "Rank higher and attract qualified organic traffic with content that converts.", features: ["Keyword research", "On-page SEO", "Blog & article writing", "Link building", "Technical SEO", "Topic clusters"] },
      { icon: Share2, title: "Social Media Marketing", description: "Build an engaged community and consistent brand presence across every platform.", features: ["Content calendars", "Reels & shorts", "Community management", "Influencer collabs", "Hashtag strategy", "Analytics reports"] },
      { icon: Mail, title: "Email & WhatsApp Marketing", description: "Nurture leads and re-engage customers with high-converting messaging flows.", features: ["Email automation", "Newsletter design", "Drip campaigns", "WhatsApp broadcasts", "Segmentation", "A/B testing"] },
      { icon: Target, title: "Conversion Rate Optimization", description: "Turn more of your existing traffic into customers with data-driven optimization.", features: ["Heatmap analysis", "A/B testing", "Landing page CRO", "Funnel audits", "Form optimization", "User research"] },
    ]}
    whyChooseTitle={<>Why <span className="gradient-text">Brands Choose Us</span></>}
    whyChoose={[
      { icon: BarChart3, title: "Data-Driven Strategy", desc: "Every decision backed by analytics and insights." },
      { icon: Zap, title: "Fast Execution", desc: "Agile campaigns shipped weekly, not monthly." },
      { icon: Users, title: "Dedicated Experts", desc: "Specialists for SEO, social, paid and content." },
      { icon: Award, title: "Proven ROI", desc: "Measurable growth across traffic, leads and revenue." },
    ]}
    ctaTitle="Ready to Scale Your Growth?"
    ctaSubtitle="Let's build a digital marketing engine that compounds your results month after month."
  />
);
export default DigitalMarketingPage;
