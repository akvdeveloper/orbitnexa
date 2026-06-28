import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { Database, Briefcase, Users, Workflow, Cloud, ShieldCheck, Zap, BarChart3, Settings, Sparkles } from "lucide-react";

const SoftwareERPCRMPage = () => (
  <ServicePageTemplate
    metaTitle="Software, ERP & CRM Development | OrbitNexa"
    metaDescription="Custom software, ERP and CRM development services to streamline operations, automate workflows and scale your business with confidence."
    canonicalPath="/services/software-erp-crm"
    badgeIcon={Database}
    badgeText="Software / ERP / CRM Development"
    heroTitle={<>Custom <span className="gradient-text">Software, ERP & CRM</span> Built For You</>}
    heroSubtitle="Tailor-made software solutions that automate operations, unify data and give your team superpowers."
    servicesSectionTitle={<>Our <span className="gradient-text">Software Solutions</span></>}
    servicesSectionSubtitle="From idea to deployment — robust enterprise systems that just work."
    services={[
      { icon: Briefcase, title: "Custom ERP Development", description: "Unified ERPs that connect finance, inventory, HR and operations.", features: ["Finance modules", "Inventory & supply chain", "HR & payroll", "Procurement", "Reports & dashboards", "Multi-branch support"] },
      { icon: Users, title: "CRM Development", description: "Sales and customer management systems that scale your revenue team.", features: ["Lead management", "Pipeline tracking", "Automation flows", "Email & WhatsApp", "Custom reports", "Mobile-friendly"] },
      { icon: Workflow, title: "Workflow Automation", description: "Automate repetitive business processes and free your team to focus on growth.", features: ["Approval workflows", "Document automation", "Integrations", "Notifications", "SLAs & escalations", "Audit logs"] },
      { icon: Cloud, title: "SaaS & Cloud Software", description: "Scalable cloud-native SaaS platforms with secure multi-tenant architecture.", features: ["Multi-tenant SaaS", "Subscription billing", "Role-based access", "Cloud hosting", "API ecosystem", "DevOps & monitoring"] },
    ]}
    whyChooseTitle={<>Why Choose <span className="gradient-text">OrbitNexa</span></>}
    whyChoose={[
      { icon: ShieldCheck, title: "Enterprise-Grade Security", desc: "Built with security and compliance at the core." },
      { icon: Zap, title: "Fast Implementation", desc: "Agile delivery in weeks, not months." },
      { icon: BarChart3, title: "Actionable Analytics", desc: "Live dashboards on KPIs that matter to you." },
      { icon: Settings, title: "Fully Customizable", desc: "Adapted to your processes, not the other way around." },
    ]}
    ctaTitle="Ready to Streamline Your Business?"
    ctaSubtitle="Let's design a software solution that scales with your ambition."
  />
);
export default SoftwareERPCRMPage;
