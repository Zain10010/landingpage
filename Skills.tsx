import { Award, Code, Users, Cloud } from "lucide-react";
import Sticker from "@/components/Sticker";
import BrainSticker from "@/components/stickers/BrainSticker";
import StarSticker from "@/components/stickers/StarSticker";
import CoffeeSticker from "@/components/stickers/CoffeeSticker";

const technicalSkills = [
  { name: "Python", level: 90 },
  { name: "MySQL", level: 85 },
  { name: "C", level: 75 },
  { name: "Power BI", level: 70 },
  { name: "AutoCAD", level: 65 },
  { name: "R Programming", level: 80 },
];

const softSkills = [
  { name: "Problem Solving", icon: "🧩" },
  { name: "Teamwork", icon: "🤝" },
  { name: "Communication", icon: "💬" },
];

const certifications = [
  { name: "Generative AI with Vertex AI: Prompt Design", org: "Google Cloud", platform: "Coursera" },
  { name: "Build an AI Image Generator using Imagen on Vertex AI", org: "Google Cloud", platform: "Coursera" },
  { name: "Introduction to Generative AI", org: "Google Cloud", platform: "Coursera" },
  { name: "GenAI Powered Data Analytics Job Simulation", org: "Tata Group", platform: "Forage" },
  { name: "Azure Fundamentals", org: "Microsoft", platform: "Certiport" },
  { name: "Git Training", org: "IIT Bombay", platform: "Spoken Tutorial", score: "63.33%" },
  { name: "Rapid Development for AI Services", org: "IBM", platform: "Etrain Education" },
  { name: "R Training", org: "IIT Bombay", platform: "Spoken Tutorial", score: "90%" },
  { name: "R Programming", org: "IBM", platform: "Cognitive Class" },
  { name: "AI Fundamentals", org: "Great Learning", platform: "" },
  { name: "Webinar on Artificial Super Intelligence", org: "YIT Moodbidri", platform: "" },
];

const Skills = () => {
  return (
    <div className="min-h-screen mesh-background pt-28 pb-20 relative">
      {/* Stickers */}
      <Sticker className="top-36 right-[10%]" rotate={10}>
        <BrainSticker size={0} />
      </Sticker>
      <Sticker className="top-[55%] left-[5%]" rotate={-15} delay="delayed">
        <StarSticker size={0} />
      </Sticker>
      <Sticker className="bottom-40 right-[8%]" rotate={8} delay="slow">
        <CoffeeSticker size={0} />
      </Sticker>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 animate-fade-in">
          <h1 className="section-heading">
            Skills & <span className="gradient-text">Certifications</span>
          </h1>
          <p className="section-subheading">
            A comprehensive overview of my technical expertise and professional achievements.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div className="space-y-8">
            <div className="glass-card p-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Code size={20} className="text-primary" />
                </div>
                <h2 className="text-2xl font-bold font-display gradient-text">Technical Skills</h2>
              </div>
              
              <div className="space-y-6">
                {technicalSkills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-primary font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-secondary/50 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-400 transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="glass-card p-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Users size={20} className="text-accent" />
                </div>
                <h2 className="text-2xl font-bold font-display gradient-text-accent">Soft Skills</h2>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {softSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-4 rounded-xl bg-secondary/30 text-center hover:bg-secondary/50 transition-colors group"
                  >
                    <div className="text-3xl mb-2 group-hover:scale-125 transition-transform">
                      {skill.icon}
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="glass-card p-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Award size={20} className="text-primary" />
              </div>
              <h2 className="text-2xl font-bold font-display gradient-text">Certifications</h2>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all group border border-transparent hover:border-primary/20"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <span className="text-primary font-bold text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-sm leading-tight mb-1">{cert.name}</h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs text-primary">{cert.org}</span>
                        {cert.platform && (
                          <>
                            <span className="text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground">{cert.platform}</span>
                          </>
                        )}
                        {cert.score && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                            {cert.score}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
