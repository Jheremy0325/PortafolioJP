import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Download, Github, Linkedin, Code } from "lucide-react";
import physicsGif from "@/assets/physics.gif";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-30"></div>
      <div className="absolute top-20 left-20 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-48 h-48 bg-tech-cyan/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      
      <div className="container max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-2">
              <p className="text-primary font-mono text-lg animate-typing overflow-hidden whitespace-nowrap border-r-4 border-primary">
                console.log("¡Hola, Mundo!");
              </p>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <span className="text-foreground">Soy </span>
                <span className="">
                  Jheremy
                </span>
              </h1>
              <h2 className="text-3xl md:text-4xl font-bold text-primary/80">
                Systems Engineer
              </h2>
            </div>

            <p className="text-xl text-foreground/70 leading-relaxed max-w-2xl">
              Estudiante de <span className="text-primary font-semibold">Ingeniería de Sistemas</span> especializado en 
              desarrollo full stack, redes Cisco y automatización de procesos tecnológicos.
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-6 text-sm">
              {[
                { icon: <MapPin className="h-4 w-4" />, text: "Lima, Perú", color: "text-emerald" },
                { icon: <Phone className="h-4 w-4" />, text: "+51 946 313 163", color: "text-cyan" },
                { icon: <Mail className="h-4 w-4" />, text: "jheremiponte2016@gmail.com", color: "text-purple" }
              ].map((item, index) => (
                <div key={index} className={`flex items-center gap-2 ${item.color}`}>
                  {item.icon}
                  <span className="text-foreground/70">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Button 
                onClick={() => scrollToSection("experience")}
                className="gradient-hero text-white shadow-glow hover:shadow-hover transition-all duration-500 transform hover:scale-105 px-8 py-4 text-lg animate-glow-pulse"
              >
                <Code className="h-5 w-5 mr-2" />
                Ver mi trabajo
              </Button>
              <Button 
                variant="outline" 
                onClick={() => scrollToSection("contact")}
                className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground shadow-card hover:shadow-hover transition-all duration-500 px-8 py-4 text-lg glass-effect"
              >
                <Download className="h-5 w-5 mr-2" />
                Descargar CV
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              {[
        { icon: <Github className="h-5 w-5" />, href: "https://github.com/Jheremy0325" },
                        { icon: <Linkedin className="h-5 w-5" />, href: "https://www.linkedin.com/in/jheremy-alois-ponte-martel-28061b338" }
              ].map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="icon"
                  className="text-foreground/60 hover:text-primary hover:bg-primary/10 transition-all duration-300"
                  asChild
                >
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.icon}
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="flex justify-center lg:justify-end animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl animate-glow-pulse"></div>
              <div className="relative w-80 h-96 rounded-3xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-500 transform hover:scale-105">
                <img 
                  src={physicsGif} 
                  alt="Jheremy Ponte - Systems Engineer" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              </div>
              {/* Floating Tech Icons */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-glow animate-float">
                <Code className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;