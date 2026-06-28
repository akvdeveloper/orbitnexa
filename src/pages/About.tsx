import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, Eye, Users, Award, ArrowRight } from "lucide-react";
import CEO from "@/assets/CEO.jpeg";
import Graphic from "@/assets/Graphic Designer.jpeg";
import marketing from "@/assets/Marketing Head.jpg";
import Dev from "@/assets/Developer.jpeg";

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description: "Every project we undertake is focused on delivering measurable results that impact your bottom line.",
  },
  {
    icon: Eye,
    title: "Innovation First",
    description: "We stay ahead of trends and leverage cutting-edge technologies to give you a competitive advantage.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description: "We work as an extension of your team, ensuring seamless collaboration and communication.",
  },
  {
    icon: Award,
    title: "Quality Excellence",
    description: "Our commitment to quality is unwavering, with meticulous attention to every detail.",
  },
];

const team = [
  {
    name: "Priya",
    role: "Founder & Creative Director",
    image: CEO,
  },
  {
    name: "Upasana",
    role: "Business Developer",
    image: marketing,
  },
  {
    name: "Aasif Waquar",
    role: "Designer",
    image: Graphic,
  },
  {
    name: "Amit Kumar",
    role: "Digital Marketing Specialist",
    image: Dev,
  },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us – OrbitNexa | Web Design Agency & Digital Experts</title>
        <meta
          name="description"
          content="Learn about OrbitNexa, a modern web design agency and digital solutions company. Meet our team of branding experts, developers, and marketing specialists."
        />
        <meta
          name="keywords"
          content="web design agency, digital solutions, branding experts, about us, creative team, digital marketing agency"
        />
        <link rel="canonical" href="https://orbitnexa.in/about" />
        
        <meta property="og:type" content="website" />
        <meta property="og:title" content="About Us – OrbitNexa | Web Design Agency" />
        <meta
          property="og:description"
          content="Meet the team behind OrbitNexa – passionate digital experts dedicated to transforming your online presence."
        />
      </Helmet>

      <Layout>
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-muted relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-secondary/10 blur-3xl" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                About <span className="gradient-text">OrbitNexa</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                We're a modern digital agency passionate about creating exceptional web experiences that drive growth and transform brands.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="animate-slide-in-left">
                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
                  Our <span className="gradient-text">Story</span>
                </h2>
                <p className="text-muted-foreground mb-4">
                  Founded with a vision to bridge the gap between stunning design and powerful functionality, OrbitNexa has grown into a full-service digital agency serving clients worldwide.
                </p>
                <p className="text-muted-foreground mb-4">
                  We believe that every business deserves a digital presence that not only looks exceptional but also performs exceptionally. Our team combines creativity with technical expertise to deliver solutions that drive real results.
                </p>
                <p className="text-muted-foreground">
                  From startups to established enterprises, we've helped hundreds of businesses transform their digital presence and achieve their growth objectives through strategic design, development, and marketing.
                </p>
              </div>
              <div className="animate-slide-in-right">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                  alt="OrbitNexa team collaborating on a digital project"
                  className="rounded-2xl shadow-xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 lg:py-32 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <article className="bg-card rounded-2xl p-8 lg:p-12 border border-border card-hover animate-fade-in-up">
                <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower businesses with innovative digital solutions that drive growth, enhance brand visibility, and create meaningful connections with their audience. We strive to make cutting-edge web design and marketing accessible to businesses of all sizes.
                </p>
              </article>

              <article className="bg-card rounded-2xl p-8 lg:p-12 border border-border card-hover animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the go-to digital partner for ambitious businesses seeking to dominate their market online. We envision a world where every business has access to world-class digital experiences that level the playing field.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Our <span className="gradient-text">Values</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do at OrbitNexa.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <article
                  key={value.title}
                  className="bg-card rounded-2xl p-6 border border-border card-hover text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 lg:py-32 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Meet Our <span className="gradient-text">Team</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A diverse team of creative minds and technical experts dedicated to your success.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <article
                  key={member.name}
                  className="group text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative mb-4 overflow-hidden rounded-2xl">
                    <img
                      src={member.image}
                      alt={`${member.name} - ${member.role} at OrbitNexa`}
                      className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 lg:py-32 gradient-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Work Together?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help transform your digital presence.
            </p>
            <Button variant="accent" size="xl" asChild>
              <Link to="/contact">
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default About;
