import { Button } from "@/components/ui/button";
import { Shield, Zap, Globe } from "lucide-react";
import heroImage from "@/assets/hero-identity.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-hero-gradient overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary-glow rounded-full blur-xl opacity-30 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent-glow rounded-full blur-xl opacity-20 animate-pulse delay-1000" />
      
      <div className="container mx-auto px-6 text-center text-white relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Logo/Brand area */}
          <div className="flex items-center justify-center mb-8">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
              <img 
                src={heroImage} 
                alt="Dex Identity Service - Secure Authentication"
                className="w-16 h-12 object-contain"
              />
            </div>
          </div>
          
          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Secure Identity
            <span className="block bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-8 text-white/80 max-w-3xl mx-auto leading-relaxed">
            Enterprise-grade authentication and identity management that scales with your business. 
            Secure, reliable, and developer-friendly.
          </p>
          
          {/* Key features */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
              <Shield className="w-5 h-5" />
              <span className="text-sm font-medium">Bank-level Security</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
              <Zap className="w-5 h-5" />
              <span className="text-sm font-medium">5-minute Setup</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
              <Globe className="w-5 h-5" />
              <span className="text-sm font-medium">Global Scale</span>
            </div>
          </div>
          
          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" size="lg" className="bg-white text-primary hover:bg-white/90 shadow-glow font-semibold px-8">
              Start Free Trial
            </Button>
            <Button variant="outline-hero" size="lg" className="px-8">
              View Documentation
            </Button>
          </div>
          
          {/* Trust indicator */}
          <div className="mt-12 text-white/60">
            <p className="text-sm mb-4">Trusted by 10,000+ developers worldwide</p>
            <div className="flex justify-center items-center gap-8 opacity-60">
              <div className="text-xs font-mono">SOC 2 Compliant</div>
              <div className="w-1 h-1 bg-white/40 rounded-full" />
              <div className="text-xs font-mono">GDPR Ready</div>
              <div className="w-1 h-1 bg-white/40 rounded-full" />
              <div className="text-xs font-mono">99.9% Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;