import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Shield, Truck, Award, ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-primary-foreground py-20">
        <div className="container px-4 text-center animate-fade-in">
          <div className="relative z-10">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 text-shadow">
              <span className="elegant-text">Bella Rose</span>
              <br />
              <span className="text-primary-foreground/90 text-4xl md:text-5xl font-playfair font-medium">Boutique</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-primary-foreground/80 leading-relaxed">
              Where elegance meets sophistication. Discover exquisite shoes and handbags crafted for the discerning woman.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button size="lg" className="boutique-button text-white hover:shadow-glow hover-lift group px-8 py-4">
                  <span className="relative z-10">Explore Collection</span>
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 hover:shadow-glow px-8 py-4">
                  Our Story
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Floating elements */}
          <div className="absolute top-20 right-10 opacity-20">
            <Sparkles className="h-12 w-12 text-white animate-float" />
          </div>
          <div className="absolute bottom-20 left-10 opacity-20" style={{ animationDelay: '1s' }}>
            <Sparkles className="h-8 w-8 text-white animate-float" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 gradient-elegant">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 elegant-text">Why Choose Bella Rose?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're committed to bringing you the finest in luxury footwear and handbags
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Luxury Quality", desc: "Premium materials and exquisite craftsmanship", color: "text-primary" },
              { icon: Truck, title: "Express Delivery", desc: "Swift delivery to your doorstep", color: "text-accent" },
              { icon: Award, title: "Curated Collection", desc: "Hand-picked designer pieces", color: "text-rose-gold" },
              { icon: Sparkles, title: "Elegant Style", desc: "Timeless pieces for sophisticated women", color: "text-primary" }
            ].map((feature, i) => (
              <div key={i} className="text-center group hover-lift animate-scale-in boutique-card p-8" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-rose rounded-full opacity-20 group-hover:opacity-30 transition-opacity"></div>
                  <feature.icon className={`relative h-12 w-12 ${feature.color} mx-auto group-hover:scale-110 transition-transform`} />
                </div>
                <h3 className="font-playfair font-semibold text-lg mb-3">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
