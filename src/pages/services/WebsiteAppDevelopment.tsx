import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { Code2, Smartphone, ShoppingCart, Globe, Layers, Zap, ShieldCheck, Rocket, Gauge, Sparkles } from "lucide-react";

const WebsiteAppDevelopmentPage = () => (
  <ServicePageTemplate
    metaTitle="Website & App Development Services | OrbitNexa"
    metaDescription="Custom website and mobile app development services — fast, scalable and beautifully designed web and app experiences built to convert."
    canonicalPath="/services/website-app-development"
    badgeIcon={Code2}
    badgeText="Website & App Development"
    heroTitle={<>Modern <span className="gradient-text">Websites & Apps</span> Built to Scale</>}
    heroSubtitle="From marketing sites to complex web apps and mobile apps — we build fast, reliable, conversion-focused digital products."
    servicesSectionTitle={<>Our <span className="gradient-text">Development Services</span></>}
    servicesSectionSubtitle="Full-stack development across web, mobile and e-commerce platforms."
    services={[
      { icon: Globe, title: "Custom Website Development", description: "Hand-crafted websites built on modern stacks for performance and SEO.", features: ["React & Next.js", "Headless CMS", "SEO-first build", "Animations & UX", "CMS integrations", "Hosting setup"] },
      { icon: ShoppingCart, title: "E-commerce Development", description: "High-converting Shopify, WooCommerce and custom commerce stores.", features: ["Shopify development", "WooCommerce", "Custom checkout", "Payment gateways", "Inventory sync", "Speed optimization"] },
      { icon: Smartphone, title: "Mobile App Development", description: "Cross-platform iOS and Android apps with native-like performance.", features: ["React Native", "Flutter", "API integration", "Push notifications", "App store launch", "Maintenance & support"] },
      { icon: Layers, title: "Web App & SaaS Development", description: "Scalable web applications and SaaS platforms with secure architectures.", features: ["Custom dashboards", "Authentication", "Role-based access", "API & integrations", "Cloud infrastructure", "DevOps & CI/CD"] },
    ]}
    whyChooseTitle={<>Why Build With <span className="gradient-text">OrbitNexa</span></>}
    whyChoose={[
      { icon: Zap, title: "Blazing Fast", desc: "Core Web Vitals and Lighthouse scores that win." },
      { icon: ShieldCheck, title: "Secure by Default", desc: "Best practices for auth, data, and infrastructure." },
      { icon: Gauge, title: "SEO-First Build", desc: "Semantic HTML, schema, and clean architecture." },
      { icon: Rocket, title: "Scalable Stack", desc: "Built to grow with your business and traffic." },
    ]}
    ctaTitle="Ready to Build Something Amazing?"
    ctaSubtitle="Let's turn your idea into a beautiful, high-performing website or app."
  />
);
export default WebsiteAppDevelopmentPage;
