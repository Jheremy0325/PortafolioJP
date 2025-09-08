import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Code, 
  Database, 
  Network, 
  Monitor, 
  Server, 
  Wrench, 
  HardDrive,
  Wifi
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programación",
      icon: <Code className="h-6 w-6" />,
      color: "text-emerald",
      skills: ["Java", "JavaScript", "Python"]
    },
    {
      title: "Bases de Datos",
      icon: <Database className="h-6 w-6" />,
      color: "text-purple",
      skills: ["MySQL", "SQL Server", "SupaBase", "PostgreSQL"]
    },
    {
      title: "Redes",
      icon: <Network className="h-6 w-6" />,
      color: "text-cyan",
      skills: ["CCNA", "Routers Cisco", "Switches Cisco", "Packet Tracer"]
    },
    {
      title: "Frontend",
      icon: <Monitor className="h-6 w-6" />,
      color: "text-emerald",
      skills: ["React", "Vite", "Bootstrap", "HTML", "CSS", "JavaScript"]
    },
    {
      title: "Backend",
      icon: <Server className="h-6 w-6" />,
      color: "text-blue",
      skills: ["Node.js", "Express.js", "API REST"]
    },
    {
      title: "Infraestructura",
      icon: <Server className="h-6 w-6" />,
      color: "text-purple",
      skills: ["Windows Server"]
    },
    {
      title: "Herramientas",
      icon: <Wrench className="h-6 w-6" />,
      color: "text-cyan",
      skills: ["GitHub", "Power BI", "Python", "Office"]
    },
    {
      title: "Hardware & Soporte",
      icon: <HardDrive className="h-6 w-6" />,
      color: "text-orange",
      skills: ["Mantenimiento", "Soporte Técnico", "Helpdesk"]
    },
    {
      title: "Conexiones Remotas",
      icon: <Wifi className="h-6 w-6" />,
      color: "text-emerald",
      skills: ["Cisco", "Huawei", "Gestión Remota"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background"></div>
      <div className="absolute top-40 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-tech-cyan/10 rounded-full blur-3xl"></div>
      
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="">
              Stack Tecnológico
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Stack tecnológico con conocimientos sólidos en desarrollo full stack, 
            redes y administración de sistemas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card 
              key={category.title} 
              className="glass-effect shadow-card hover:shadow-hover transition-all duration-500 group animate-slide-up transform hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3">
                  <div className="p-3 rounded-xl gradient-hero text-white group-hover:animate-float shadow-glow">
                    {category.icon}
                  </div>
                  <span className={`${category.color} font-bold text-lg`}>
                    {category.title}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105 border border-primary/20"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Card className="glass-effect shadow-glow max-w-3xl mx-auto border border-primary/20">
            <CardContent className="p-10">
              <h3 className="text-3xl font-bold mb-6  bg-clip-text ">
                Nivel de Dominio
              </h3>
              <p className="text-foreground/80 text-lg leading-relaxed">
                Como estudiante de <span className="text-primary font-semibold">ciclo 9</span>, poseo 
                conocimientos sólidos en todas estas tecnologías, con capacidad para 
                <span className="text-primary font-semibold"> defender y aplicar</span> estos conocimientos 
                en proyectos reales y entornos profesionales de manera efectiva.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;