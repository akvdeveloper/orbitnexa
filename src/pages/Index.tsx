import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Brands from "@/components/home/Brands";
import Testimonials from "@/components/home/Testimonials";
import Portfolio from "@/components/home/Portfolio";
import CTA from "@/components/home/CTA";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>OrbitNexa – Website Design, Development & Digital Marketing Agency</title>
        <meta
          name="description"
          content="OrbitNexa is a modern digital agency specializing in website design, development, branding, SEO, and digital marketing. We help businesses grow online with stunning websites and data-driven strategies."
        />
        <meta
          name="keywords"
          content="web design agency, digital solutions, website development, branding experts, SEO services, digital marketing, creative agency"
        />
        <link rel="canonical" href="https://orbitnexa.in" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="OrbitNexa – Website Design, Development & Digital Marketing Agency" />
        <meta
          property="og:description"
          content="We craft stunning websites, build powerful digital experiences, and drive measurable growth through strategic SEO and marketing solutions."
        />
        <meta property="og:url" content="https://orbitnexa.in" />
        <meta property="og:site_name" content="OrbitNexa" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="OrbitNexa – Website Design, Development & Digital Marketing Agency" />
        <meta
          name="twitter:description"
          content="We craft stunning websites, build powerful digital experiences, and drive measurable growth through strategic SEO and marketing solutions."
        />
      </Helmet>
      
      <Layout>
        <Hero />
        <Services />
        <Brands />
        <Testimonials />
        <Portfolio />
        <CTA />
      </Layout>
    </>
  );
};

export default Index;
