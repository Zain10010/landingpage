import { useState } from "react";
import { Send, Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Sticker from "@/components/Sticker";
import HeartSticker from "@/components/stickers/HeartSticker";
import StarSticker from "@/components/stickers/StarSticker";
import RocketSticker from "@/components/stickers/RocketSticker";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent! 🎉",
      description: "Thanks for reaching out. I'll get back to you soon!",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const contactLinks = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: "zainulabideen0927@gmail.com",
      href: "mailto:zainulabideen0927@gmail.com",
    },
    {
      icon: <Phone size={20} />,
      label: "Phone",
      value: "+91 9074567918",
      href: "tel:+919074567918",
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: "Mangalore, Karnataka, India",
      href: null,
    },
  ];

  const socialLinks = [
    {
      icon: <Github size={24} />,
      label: "GitHub",
      href: "https://github.com/Zain10010",
    },
    {
      icon: <Linkedin size={24} />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/zainulabideen05",
    },
  ];

  return (
    <div className="min-h-screen mesh-background pt-28 pb-20 relative">
      {/* Stickers */}
      <Sticker className="top-36 right-[8%]" rotate={15}>
        <HeartSticker size={0} />
      </Sticker>
      <Sticker className="top-[60%] left-[5%]" rotate={-12} delay="delayed">
        <StarSticker size={0} />
      </Sticker>
      <Sticker className="bottom-32 right-[15%]" rotate={8} delay="slow">
        <RocketSticker size={0} />
      </Sticker>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-16 animate-fade-in">
          <h1 className="section-heading">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="section-subheading">
            Have a project in mind or just want to say hello? I'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl">
          {/* Contact Form */}
          <div className="glass-card p-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-2xl font-bold font-display mb-6 gradient-text">
              Send a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-secondary/50 border-white/10 focus:border-primary"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-secondary/50 border-white/10 focus:border-primary"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="bg-secondary/50 border-white/10 focus:border-primary resize-none"
                />
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full">
                <Send size={18} />
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="glass-card p-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-2xl font-bold font-display mb-6 gradient-text-accent">
                Contact Info
              </h2>
              <div className="space-y-4">
                {contactLinks.map((link) => (
                  <div key={link.label} className="group">
                    {link.href ? (
                      <a
                        href={link.href}
                        className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all"
                      >
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          {link.icon}
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground uppercase tracking-wider">
                            {link.label}
                          </div>
                          <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {link.value}
                          </div>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          {link.icon}
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground uppercase tracking-wider">
                            {link.label}
                          </div>
                          <div className="font-medium">{link.value}</div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-card p-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <h2 className="text-2xl font-bold font-display mb-6 gradient-text">
                Let's Connect
              </h2>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex flex-col items-center gap-3 p-6 rounded-xl bg-secondary/30 hover:bg-secondary/50 hover:border-primary/30 border border-transparent transition-all group"
                  >
                    <div className="text-muted-foreground group-hover:text-primary transition-colors group-hover:scale-110">
                      {link.icon}
                    </div>
                    <span className="text-sm font-medium">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card p-6 text-center animate-fade-in glow-primary" style={{ animationDelay: "0.4s" }}>
              <div className="inline-flex items-center gap-2 text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="font-medium">Available for opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
