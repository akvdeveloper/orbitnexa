import { Building2 } from "lucide-react";

const currentClients = [
  { name: "TechFlow", industry: "Technology" },
  { name: "GreenLeaf Co", industry: "Sustainability" },
  { name: "UrbanStyle", industry: "Fashion" },
  { name: "FitLife Pro", industry: "Fitness" },
  { name: "CloudNest", industry: "SaaS" },
  { name: "Artisan Foods", industry: "Food & Beverage" },
];

const pastClients = [
  { name: "StartupHub", industry: "Incubator" },
  { name: "MediaPulse", industry: "Media" },
  { name: "EcoVentures", industry: "Environment" },
  { name: "DigitalEdge", industry: "Marketing" },
  { name: "HealthFirst", industry: "Healthcare" },
  { name: "EduSpark", industry: "Education" },
];

const Brands = () => {
  return (
    <section className="py-16 lg:py-24 bg-muted overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
            Trusted by <span className="gradient-text">Amazing Brands</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We've partnered with innovative companies across industries to deliver exceptional digital experiences.
          </p>
        </div>

        {/* Currently Working With */}
        <div className="mb-12">
          <p className="text-center text-sm font-medium text-primary mb-6 uppercase tracking-wider">
            Currently Working With
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
            {currentClients.map((client, index) => (
              <div
                key={client.name}
                className="group bg-card rounded-xl p-6 text-center card-hover border border-border hover:border-primary/30"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground text-sm">
                  {client.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {client.industry}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Past Clients */}
        <div>
          <p className="text-center text-sm font-medium text-secondary mb-6 uppercase tracking-wider">
            Proud to Have Worked With
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
            {pastClients.map((client, index) => (
              <div
                key={client.name}
                className="group bg-card/50 rounded-xl p-6 text-center card-hover border border-border/50 hover:border-secondary/30"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <Building2 className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-foreground text-sm">
                  {client.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {client.industry}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;
