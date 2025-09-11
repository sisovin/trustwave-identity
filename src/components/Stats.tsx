import { TrendingUp, Users, Shield, Clock } from "lucide-react";

const Stats = () => {
  const stats = [
    {
      icon: Users,
      value: "10M+",
      label: "Active Users Protected",
      description: "Securing identities worldwide"
    },
    {
      icon: Shield,
      value: "99.9%",
      label: "Uptime Guarantee",
      description: "Always available when you need it"
    },
    {
      icon: Clock,
      value: "<100ms",
      label: "Authentication Speed",
      description: "Lightning-fast response times"
    },
    {
      icon: TrendingUp,
      value: "500%",
      label: "Faster Integration",
      description: "Compared to building in-house"
    }
  ];

  return (
    <section className="py-20 bg-feature-gradient">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Trusted by 
            <span className="bg-hero-gradient bg-clip-text text-transparent"> Thousands</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join the growing community of developers and enterprises building secure applications with Dex
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={index}
                className="text-center group"
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-glow transition-smooth group-hover:scale-110">
                  <IconComponent className="w-8 h-8 text-primary-foreground" />
                </div>
                
                {/* Value */}
                <div className="text-4xl md:text-5xl font-bold text-foreground mb-2 group-hover:text-primary transition-smooth">
                  {stat.value}
                </div>
                
                {/* Label */}
                <div className="text-lg font-semibold text-foreground mb-2">
                  {stat.label}
                </div>
                
                {/* Description */}
                <p className="text-muted-foreground text-sm">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
        
        {/* Additional trust indicators */}
        <div className="mt-16 pt-12 border-t border-border">
          <div className="text-center mb-8">
            <p className="text-muted-foreground mb-6">Certified and compliant with industry standards</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">SOC 2 Type II</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">ISO 27001</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">HIPAA Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;