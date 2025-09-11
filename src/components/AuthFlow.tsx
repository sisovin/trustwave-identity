import { ArrowRight, User, Shield, CheckCircle } from "lucide-react";

const AuthFlow = () => {
  const steps = [
    {
      icon: User,
      title: "User Authenticates",
      description: "Simple login with multiple auth methods",
      color: "primary"
    },
    {
      icon: Shield,
      title: "Identity Verified",
      description: "Multi-factor verification & validation",
      color: "accent"
    },
    {
      icon: CheckCircle,
      title: "Access Granted",
      description: "Secure access to your application",
      color: "primary"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Authentication Made 
            <span className="bg-hero-gradient bg-clip-text text-transparent"> Effortless</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how Dex Identity Service streamlines the authentication process with enterprise-grade security
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="flex flex-col items-center text-center flex-1">
                  {/* Step circle */}
                  <div className={`
                    w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-card
                    ${step.color === 'primary' ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground'}
                  `}>
                    <IconComponent className="w-10 h-10" />
                  </div>
                  
                  {/* Step content */}
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground max-w-xs">{step.description}</p>
                  
                  {/* Arrow connector (hidden on last item) */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute">
                      <ArrowRight className="w-6 h-6 text-muted-foreground ml-32 -mt-12" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Code example */}
          <div className="mt-16 bg-card rounded-xl shadow-card border p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-destructive rounded-full" />
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-sm text-muted-foreground ml-2">Quick Integration</span>
            </div>
            <pre className="text-sm text-foreground font-mono overflow-x-auto">
              <code>{`// Initialize Dex Identity Service
import { DexAuth } from '@dex-identity/sdk';

const auth = new DexAuth({
  clientId: 'your-client-id',
  domain: 'your-domain.dex.com'
});

// Authenticate user
const user = await auth.login({
  method: 'email',
  mfa: true
});`}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthFlow;