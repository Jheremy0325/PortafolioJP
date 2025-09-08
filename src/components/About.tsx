import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Target, Users } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="">
              Perfil Profesional
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Estudiante de décimo ciclo de Ingeniería de Sistemas e Informática con experiencia 
            en desarrollo full stack (Java, Node.js, React), administración de redes Cisco y 
            soporte en infraestructura TI.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="shadow-card hover:shadow-hover transition-all duration-300 group">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full gradient-hero flex items-center justify-center group-hover:animate-float">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 tech-blue">Especialización</h3>
              <p className="text-muted-foreground">
                Automatización de procesos tecnológicos y desarrollo de software
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-hover transition-all duration-300 group">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full gradient-hero flex items-center justify-center group-hover:animate-float">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 tech-purple">Colaboración</h3>
              <p className="text-muted-foreground">
                Adaptación fácil a equipos colaborativos y atención a incidencias técnicas
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-hover transition-all duration-300 group">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full gradient-hero flex items-center justify-center group-hover:animate-float">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 tech-cyan">Aprendizaje</h3>
              <p className="text-muted-foreground">
                Proactivo, resolutivo y comprometido con el aprendizaje continuo
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-card">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">
              <span className="">
                Formación Académica
              </span>
            </h3>
            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6">
                <h4 className="text-xl font-bold tech-blue">Universidad Tecnológica del Perú</h4>
                <p className="text-lg text-muted-foreground">Ingeniería de Sistemas e Informática</p>
                <p className="text-sm text-muted-foreground">2021 – Actualidad</p>
              </div>
              <div className="border-l-4 border-primary pl-6">
                <h4 className="text-xl font-bold tech-purple">Cisco Networking Academy</h4>
                <ul className="text-muted-foreground space-y-1">
                  <li>• CCNAv7: Introducción a Redes (2022)</li>
                  <li>• CCNAv7: Switching, Routing and Wireless Essentials (2023)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;