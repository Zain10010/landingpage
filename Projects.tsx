import { ExternalLink, Github, Cpu, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import Sticker from "@/components/Sticker";
import RocketSticker from "@/components/stickers/RocketSticker";
import CodeSticker from "@/components/stickers/CodeSticker";
import LightningSticker from "@/components/stickers/LightningSticker";

const projects = [
  {
    title: "Quantum ML for Cancer Immunotherapy",
    description:
      "Conducted research on Quantum ML models to predict patient response to immunotherapy. Compared classical ML models with QSVM and Variational Quantum Circuits. Achieved improved accuracy via hybrid quantum-classical modeling.",
    tags: ["Python", "PennyLane", "Qiskit", "Scikit-learn", "RNA Clinical Dataset"],
    icon: <Cpu className="text-primary" size={24} />,
    featured: true,
    type: "Research Paper",
  },
  {
    title: "Alumni Information Management System",
    description:
      "Developed a web-based platform to store and manage alumni details of the college. Implemented secure authentication and efficient database access. Enhanced usability through an intuitive user interface.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    icon: <Database className="text-accent" size={24} />,
    featured: false,
    type: "Web Application",
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen mesh-background pt-28 pb-20 relative">
      {/* Stickers */}
      <Sticker className="top-40 right-[8%]" rotate={12}>
        <RocketSticker size={0} />
      </Sticker>
      <Sticker className="top-[50%] left-[5%]" rotate={-8} delay="delayed">
        <CodeSticker size={0} />
      </Sticker>
      <Sticker className="bottom-32 right-[12%]" rotate={15} delay="slow">
        <LightningSticker size={0} />
      </Sticker>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 animate-fade-in">
          <h1 className="section-heading">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="section-subheading">
            Exploring the intersection of AI, quantum computing, and practical web development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`glass-card p-8 group hover:border-primary/30 transition-all duration-500 animate-fade-in ${
                project.featured ? "md:col-span-2 glow-primary" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {project.icon}
                  </div>
                  <div>
                    <span className="text-xs text-primary font-medium uppercase tracking-wider">
                      {project.type}
                    </span>
                    <h3 className="text-xl font-bold font-display">{project.title}</h3>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="skill-tag text-xs">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="hero-outline" size="sm">
                  <Github size={16} />
                  View Code
                </Button>
                {project.featured && (
                  <Button variant="hero" size="sm">
                    <ExternalLink size={16} />
                    Read Paper
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* More Projects Coming Soon */}
        <div className="mt-12 text-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <div className="glass-card inline-flex items-center gap-3 px-6 py-4">
            <span className="text-2xl">🚀</span>
            <span className="text-muted-foreground">More exciting projects coming soon...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
