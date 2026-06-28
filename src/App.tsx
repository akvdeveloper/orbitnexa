import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import WebsiteDesign from "./pages/services/WebsiteDesign";
import WebsiteDevelopment from "./pages/services/WebsiteDevelopment";
import BrandingLogo from "./pages/services/BrandingLogo";
import SeoMarketing from "./pages/services/SeoMarketing";
import SocialMedia from "./pages/services/SocialMedia";
import PRServices from "./pages/services/PRServices";
import DigitalMarketing from "./pages/services/DigitalMarketing";
import PerformanceMarketing from "./pages/services/PerformanceMarketing";
import SEO from "./pages/services/SEO";
import WebsiteAppDevelopment from "./pages/services/WebsiteAppDevelopment";
import SoftwareERPCRM from "./pages/services/SoftwareERPCRM";
import ScrollToTop from "./components/ScrollToTop";
import PrivacyPolicy from "./components/policies/PrivacyPolicy";
import TermsConditions from "./components/policies/TermsConditions";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/pr-services" element={<PRServices />} />
            <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
            <Route path="/services/performance-marketing" element={<PerformanceMarketing />} />
            <Route path="/services/seo" element={<SEO />} />
            <Route path="/services/website-app-development" element={<WebsiteAppDevelopment />} />
            <Route path="/services/software-erp-crm" element={<SoftwareERPCRM />} />
            {/* Legacy service routes */}
            <Route path="/services/website-design" element={<WebsiteDesign />} />
            <Route path="/services/website-development" element={<WebsiteDevelopment />} />
            <Route path="/services/branding-logo" element={<BrandingLogo />} />
            <Route path="/services/seo-marketing" element={<SeoMarketing />} />
            <Route path="/services/social-media" element={<SocialMedia />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsConditions/>} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
