import { Link } from "react-router-dom";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Sticker from "@/components/Sticker";
import RocketSticker from "@/components/stickers/RocketSticker";
import CodeSticker from "@/components/stickers/CodeSticker";
import BrainSticker from "@/components/stickers/BrainSticker";
import StarSticker from "@/components/stickers/StarSticker";
import LightningSticker from "@/components/stickers/LightningSticker";
import HeartSticker from "@/components/stickers/HeartSticker";
import CoffeeSticker from "@/components/stickers/CoffeeSticker";

const Index = () => {
  return (
    <div className="min-h-screen mesh-background relative overflow-hidden">
      {/* Floating Stickers */}
      <Sticker className="top-20 left-[5%] md:left-[10%]" rotate={-15}>
        <RocketSticker size={0} />
      </Sticker>
      <Sticker className="top-32 right-[5%] md:right-[12%]" rotate={12} delay="delayed">
        <CodeSticker size={0} />
      </Sticker>
      <Sticker className="top-[60%] left-[3%] md:left-[8%]" rotate={-8} delay="slow">
        <BrainSticker size={0} />
      </Sticker>
      <Sticker className="bottom-32 right-[8%] md:right-[15%]" rotate={15}>
        <StarSticker size={0} />
      </Sticker>
      <Sticker className="top-[45%] right-[3%] md:right-[5%]" rotate={-5} delay="delayed">
        <LightningSticker size={0} />
      </Sticker>
      <Sticker className="bottom-20 left-[15%]" rotate={10} delay="slow">
        <HeartSticker size={0} />
      </Sticker>
      <Sticker className="top-[75%] right-[20%] hidden md:block" rotate={-12}>
        <CoffeeSticker size={0} />
      </Sticker>

      {/* Hero Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 animate-fade-in">
            <Sparkles size={0} />
            <span>AI & Machine Learning Enthusiast</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Hi, I'm{" "}
            <span className="gradient-text">Zainul</span>
            <br />
            <span className="gradient-text-accent">Abideen</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            B.E. Student in AI & Machine Learning at Yenepoya Institute of Technology.
            Passionate about Quantum Computing & building intelligent systems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Button variant="hero" size="xl" asChild>
              <Link to="/projects">
                View My Work
                <ArrowRight size={0} />
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <a href="/Zainul_Abideen_CV.pdf" download>
                <Download size={20} />
                Download CV
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 max-w-xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="glass-card p-6 text-center glow-primary">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">8.397</div>
              <div className="text-sm text-muted-foreground">CGPA</div>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text-accent mb-2">11+</div>
              <div className="text-sm text-muted-foreground">Certifications</div>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">2+</div>
              <div className="text-sm text-muted-foreground">Projects</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce-slow">
        <span className="text-sm">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/50 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </div>
  );
};

export default Index;
