import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Sparkles, ShoppingBag, Phone } from "lucide-react";
import heroImage from "@/assets/hero-mobile-store.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] bg-gradient-hero overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Twinkle Mobiles Store" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero/80" />
      </div>
      
      {/* Floating Sparkles Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <Sparkles className="absolute top-20 left-10 text-white/30 animate-float" size={20} />
        <Sparkles className="absolute top-40 right-20 text-white/40 animate-float" size={16} style={{ animationDelay: '1s' }} />
        <Sparkles className="absolute bottom-32 left-20 text-white/35 animate-float" size={18} style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl">
          {/* Badge */}
          <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 mr-2" />
            Premium Mobile Experience
          </Badge>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Twinkle
            <span className="block bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">
              Mobiles
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Discover the latest smartphones, accessories, and tech that lights up your world. 
            Premium quality, unbeatable prices.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="lg" className="group">
              <ShoppingBag className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Shop Now
              <div className="absolute inset-0 bg-shimmer animate-shine opacity-0 group-hover:opacity-100" />
            </Button>
            
            <Button variant="whatsapp" size="lg" className="group">
              <Phone className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              WhatsApp Us
            </Button>
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-6 mt-12 text-white/80">
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5" />
              <span>Latest Models</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="w-5 h-5" />
              <span>Best Prices</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>Premium Quality</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;