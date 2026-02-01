import { GraduationCap, MapPin, Mail, Phone } from "lucide-react";
import Sticker from "@/components/Sticker";
import BrainSticker from "@/components/stickers/BrainSticker";
import StarSticker from "@/components/stickers/StarSticker";

const About = () => {
  return (
    <div className="min-h-screen mesh-background pt-28 pb-20 relative">
      {/* Stickers */}
      <Sticker className="top-32 right-[10%]" rotate={15}>
        <BrainSticker size={0} />
      </Sticker>
      <Sticker className="bottom-40 left-[8%]" rotate={-10} delay="delayed">
        <StarSticker size={0} />
      </Sticker>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 animate-fade-in">
          <h1 className="section-heading">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="section-subheading">
            Driven by curiosity and a passion for innovation in AI Machine Learning.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Bio Section */}
          <div className="space-y-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold font-display mb-4 gradient-text">
                Who I Am
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm <span className="text-foreground font-medium">Zainul Abideen N K P</span>, 
                a passionate B.E. student specializing in Artificial Intelligence and Machine Learning 
                at Yenepoya Institute of Technology (2023-2027).
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My journey in tech is driven by a deep fascination with machine learning 
                and its applications in real world problems. I've already done research on using 
                Quantum ML for cancer immunotherapy prediction, showcasing my commitment to 
                impactful innovation.
              </p>
            </div>

            {/* Contact Info */}
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold font-display mb-6 gradient-text-accent">
                Get In Touch
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <span>Mangalore, Karnataka, India</span>
                </div>
                <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail size={18} className="text-primary" />
                  </div>
                  <a href="mailto:zainulabideen0927@gmail.com" className="hover:text-primary">
                    zainulabideen0927@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone size={18} className="text-primary" />
                  </div>
                  <span>+91 9074567918</span>
                </div>
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div className="space-y-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold font-display mb-6 gradient-text">
                Education
              </h2>
              
              <div className="space-y-6">
                {/* Current Education */}
                <div className="relative pl-8 border-l-2 border-primary/30">
                  <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <GraduationCap size={12} className="text-primary-foreground" />
                  </div>
                  <div className="glass-card p-6 ml-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-lg">B.E. in Artificial Intelligence & Machine Learning</h3>
                      <span className="text-primary text-sm font-medium">2023-2027</span>
                    </div>
                    <p className="text-muted-foreground mb-2">Yenepoya Institute of Technology,Moodbidri</p>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                      <span className="font-semibold">CGPA: 8.397</span>
                    </div>
                  </div>
                </div>

                {/* Pre-University */}
                <div className="relative pl-8 border-l-2 border-accent/30">
                  <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                    <GraduationCap size={12} className="text-accent-foreground" />
                  </div>
                  <div className="glass-card p-6 ml-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-lg">Pre-University (Science)</h3>
                      <span className="text-accent text-sm font-medium">2021-2023</span>
                    </div>
                    <p className="text-muted-foreground">MASS GHSS Ettikulam,Kannur,Kerala</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold font-display mb-6 gradient-text-accent">
                Quick Facts
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-secondary/30 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">🎓</div>
                  <div className="text-sm text-muted-foreground">3rd Year Student</div>
                </div>
                <div className="p-4 rounded-xl bg-secondary/30 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">📚</div>
                  <div className="text-sm text-muted-foreground">passionate Researcher</div>
                </div>
                <div className="p-4 rounded-xl bg-secondary/30 text-center">
                  <div className="text-2xl font-bold text-accent mb-1">⚛️</div>
                  <div className="text-sm text-muted-foreground">AI & ML</div>
                </div>
                <div className="p-4 rounded-xl bg-secondary/30 text-center">
                  <div className="text-2xl font-bold text-accent mb-1">☁️</div>
                  <div className="text-sm text-muted-foreground">Azure Certified</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
