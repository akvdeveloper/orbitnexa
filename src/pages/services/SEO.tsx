import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { Search, FileText, Link2, Globe, Gauge, MapPin, BarChart3, TrendingUp, Award, ShieldCheck } from "lucide-react";

const SEOPage = () => (
  <ServicePageTemplate
    metaTitle="SEO Services – Rank Higher on Google | OrbitNexa"
    metaDescription="Comprehensive SEO services: technical SEO, on-page, off-page, local SEO and content strategy that grow organic traffic and revenue."
    canonicalPath="/services/seo"
    badgeIcon={Search}
    badgeText="Search Engine Optimization"
    heroTitle={<>Rank Higher with <span className="gradient-text">Strategic SEO</span></>}
    heroSubtitle="Sustainable, white-hat SEO that grows qualified organic traffic, builds authority and compounds results month over month."
    servicesSectionTitle={<>Our <span className="gradient-text">SEO Services</span></>}
    servicesSectionSubtitle="A complete SEO program covering every ranking factor that matters."
    services={[
      { icon: Gauge, title: "Technical SEO", description: "A fast, crawlable, well-structured site that search engines love.", features: ["Site audits", "Core Web Vitals", "Schema markup", "Crawl & indexation", "Site architecture", "Internal linking"] },
      { icon: FileText, title: "On-Page & Content SEO", description: "Content engineered to rank and convert for your highest-value keywords.", features: ["Keyword research", "Content briefs", "Blog optimization", "Meta & headings", "Topic clusters", "Content refreshes"] },
      { icon: Link2, title: "Off-Page SEO & Link Building", description: "Earn high-authority backlinks that boost domain authority and rankings.", features: ["Guest posting", "Digital PR links", "HARO outreach", "Niche edits", "Broken link building", "Backlink audits"] },
      { icon: MapPin, title: "Local SEO", description: "Dominate local search results and Google Maps in your service areas.", features: ["Google Business Profile", "Local citations", "Review management", "Local landing pages", "Map pack rankings", "NAP consistency"] },
    ]}
    whyChooseTitle={<>Why Our <span className="gradient-text">SEO Works</span></>}
    whyChoose={[
      { icon: TrendingUp, title: "Compounding Growth", desc: "Traffic and rankings that keep growing month after month." },
      { icon: ShieldCheck, title: "100% White-Hat", desc: "Sustainable strategies aligned with Google guidelines." },
      { icon: BarChart3, title: "Transparent Reporting", desc: "Weekly dashboards on rankings, traffic and conversions." },
      { icon: Award, title: "Proven Track Record", desc: "Hundreds of keywords ranked on page one." },
    ]}
    ctaTitle="Ready to Dominate Search?"
    ctaSubtitle="Let's grow your organic traffic and become the go-to brand in your niche."
  />
);
export default SEOPage;
