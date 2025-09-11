import { Shield, Zap, Globe, Lock, Users, BarChart3 } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level encryption, SOC 2 compliance, and advanced threat protection built-in.",
      gradient: "from-primary to-primary-glow"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Sub-100ms authentication response times with global CDN and edge optimization.",
      gradient: "from-accent to-accent-glow"
    },
    {
      icon: Globe,
      title: "Global Scale",
      description: "Handle millions of users across 190+ countries with 99.9% uptime guarantee.",
      gradient: "from-primary to-accent"
    },
    {
      icon: Lock,
      title: "Multi-Factor Auth",
      description: "SMS, email, authenticator apps, and biometric authentication options.",
      gradient: "from-accent to-primary"
    },
    {
      icon: Users,
      title: "User Management",
      description: "Complete user lifecycle management with roles, permissions, and organizations.",
      gradient: "from-primary-glow to-accent-glow"
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description: "Real-time dashboards, security analytics, and detailed user behavior insights.",
      gradient: "from-accent-glow to-primary"
    }
  ];

  return (
    <section className="py-20 bg-trust-gradient">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Everything You Need for 
            <span className="bg-hero-gradient bg-clip-text text-transparent"> Secure Identity</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive identity and access management features designed for modern applications
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="group bg-card rounded-xl p-8 shadow-card border hover:shadow-elegant transition-smooth hover:scale-105"
              >
                {/* Icon with gradient background */}
                <div className={`
                  w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} 
                  flex items-center justify-center mb-6 group-hover:shadow-glow transition-smooth
                `}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold mb-4 text-foreground group-hover:text-primary transition-smooth">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Hover indicator */}
                <div className="mt-6 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-smooth">
                  <span className="text-sm font-medium">Learn more</span>
                  <svg 
                    className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-smooth" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;