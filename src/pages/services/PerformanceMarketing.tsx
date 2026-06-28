import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { Target, TrendingUp, DollarSign, MousePointerClick, BarChart3, Zap, ShieldCheck, Users, LineChart, Sparkles } from "lucide-react";

const PerformanceMarketingPage = () => (
  <ServicePageTemplate
    metaTitle="Performance Marketing – Paid Ads That Drive ROI | OrbitNexa"
    metaDescription="Performance marketing services across Google Ads, Meta Ads, YouTube and LinkedIn to deliver predictable leads and sales with strong ROAS."
    canonicalPath="/services/performance-marketing"
    badgeIcon={Target}
    badgeText="Performance Marketing"
    heroTitle={<>Profitable <span className="gradient-text">Performance Marketing</span> Campaigns</>}
    heroSubtitle="High-ROAS paid campaigns across Meta, Google, YouTube and LinkedIn — engineered for revenue, not vanity metrics."
    servicesSectionTitle={<>Our <span className="gradient-text">Paid Media Services</span></>}
    servicesSectionSubtitle="Specialized campaigns built around your business goals and unit economics."
    services={[
      { icon: MousePointerClick, title: "Google Ads (Search, Display, PMax)", description: "Capture high-intent buyers actively searching for your products and services.", features: ["Search campaigns", "Performance Max", "Display & remarketing", "Shopping ads", "YouTube ads", "Keyword strategy"] },
      { icon: Users, title: "Meta Ads (Facebook & Instagram)", description: "Scale awareness and conversions with creative-first Meta advertising.", features: ["Funnel design", "Creative testing", "Audience research", "Pixel & CAPI setup", "Retargeting", "Catalog ads"] },
      { icon: LineChart, title: "LinkedIn & B2B Ads", description: "Reach decision-makers with precision targeting and high-converting lead gen.", features: ["Lead gen forms", "Sponsored content", "ABM campaigns", "InMail outreach", "Audience matching", "Pipeline tracking"] },
      { icon: BarChart3, title: "Analytics, Tracking & CRO", description: "Server-side tracking and CRO to make every ad rupee count.", features: ["GA4 setup", "Server-side tracking", "Attribution modeling", "Dashboard reports", "Landing page CRO", "Funnel optimization"] },
    ]}
    whyChooseTitle={<>Why Our <span className="gradient-text">Ads Win</span></>}
    whyChoose={[
      { icon: DollarSign, title: "Strong ROAS Focus", desc: "Campaigns optimized for profit, not just clicks." },
      { icon: Zap, title: "Creative Testing Engine", desc: "Constant ad creative iteration to beat fatigue." },
      { icon: ShieldCheck, title: "Transparent Reporting", desc: "Real numbers, real dashboards, no fluff." },
      { icon: TrendingUp, title: "Scalable Frameworks", desc: "Proven playbooks that scale from 1L to 1Cr ad spend." },
    ]}
    ctaTitle="Want Predictable Paid Growth?"
    ctaSubtitle="Let's build a performance marketing engine that brings consistent leads and sales."
  />
);
export default PerformanceMarketingPage;
