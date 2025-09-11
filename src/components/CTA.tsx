import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 bg-hero-gradient relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-10 right-10 w-24 h-24 bg-primary-glow rounded-full blur-xl opacity-20 animate-pulse" />
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-accent-glow rounded-full blur-xl opacity-15 animate-pulse delay-1000" />
      
      <div className="container mx-auto px-6 text-center text-white relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
              <Sparkles className="w-8 h-8" />
            </div>
          </div>
          
          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Ready to Secure
            <span className="block bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">
              Your Application?
            </span>
          </h2>
          
          {/* Description */}
          <p className="text-xl md:text-2xl mb-10 text-white/80 max-w-3xl mx-auto leading-relaxed">
            Start your free trial today and experience enterprise-grade authentication in minutes. 
            No credit card required.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button 
              variant="default" 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 shadow-glow font-semibold px-8 group"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-smooth" />
            </Button>
            <Button variant="outline-hero" size="lg" className="px-8">
              Schedule Demo
            </Button>
          </div>
          
          {/* Benefits list */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white/80">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span className="text-sm">5-minute setup</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span className="text-sm">No credit card required</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span className="text-sm">Cancel anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;