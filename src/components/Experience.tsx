import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Asesor Independiente en Redes y Comunicaciones de Datos",
      company: "Simulaciones Packet Tracer",
      period: "Octubre 2024 – Actualidad",
      location: "Remoto",
      type: "Independiente",
      highlights: [
        "Asesoría en simulaciones de Cisco Packet Tracer para Redes y Comunicaciones de Datos I y II",
        "Configuración de LAN, WAN, VLANs, inter-VLANs y direccionamiento IP",
        "Implementación de rutas estáticas y dinámicas (RIP, OSPF) y servicios como DNS y DHCP",
        "Guía práctica en seguridad de puertos y port-channel en entornos simulados"
      ],
      skills: ["Cisco Packet Tracer", "CCNA", "VLANs", "OSPF", "RIP", "DNS", "DHCP"]
    },
    {
      title: "Desarrollador Web Freelance",
      company: "Soluciones Tecnológicas para PYMEs",
      period: "2024 – Actualidad",
      location: "Remoto",
      type: "Freelance",
      highlights: [
        "Desarrollo de páginas web estáticas, dinámicas y gestionables para pequeñas empresas",
        "Uso de React, Node.js, Tailwind, Supabase y Vercel para despliegue en la nube",
        "Implementación de soluciones adaptadas, mejorando la presencia digital y el rendimiento de los negocios"
      ],
      skills: ["React", "Node.js", "Tailwind", "Supabase", "Vercel", "JavaScript"]
    },
    {
      title: "Practicante en Soporte Networking y Helpdesk",
      company: "Municipalidad de Los Olivos",
      period: "Abril 2024 – Octubre 2024",
      location: "Los Olivos, Lima",
      type: "Prácticas",
      highlights: [
        "Atendí y resolví consultas técnicas mediante llamadas, garantizando soporte remoto y presencial efectivo",
        "Configuré y mantuve más de 50 dispositivos de red Cisco, asegurando la conectividad de las áreas municipales",
        "Colaboré con el equipo técnico en la identificación y resolución de problemas recurrentes, mejorando la continuidad del servicio"
      ],
      skills: ["Cisco", "Helpdesk", "Soporte Técnico", "Redes", "Troubleshooting"]
    },
    {
      title: "Desarrollador Independiente",
      company: "Software de Gestión de Inventario y Ventas",
      period: "Noviembre 2023 – Febrero 2024",
      location: "Proyecto Personal",
      type: "Proyecto",
      highlights: [
        "Diseñé y desarrollé un sistema de inventario y ventas con Java y MySQL, automatizando el 100% del control de stock",
        "Reduje los tiempos de registro en 50% mediante la optimización de procesos",
        "Implementé notificaciones automáticas vía API Email, disminuyendo en 90% los olvidos de reposición de inventario",
        "Gestioné versiones del proyecto con GitHub y capacité a 5 usuarios finales"
      ],
      skills: ["Java", "MySQL", "GitHub", "API Email", "Gestión de Proyectos"]
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Independiente": return "bg-tech-blue/10 text-tech-blue";
      case "Freelance": return "bg-tech-purple/10 text-tech-purple";
      case "Prácticas": return "bg-tech-green/10 text-tech-green";
      case "Proyecto": return "bg-tech-cyan/10 text-tech-cyan";
      default: return "bg-primary/10 text-primary";
    }
  };

  return (
    <section id="experience" className="py-20 px-6">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className=" bg-clip-text ">
              Experiencia Profesional
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Trayectoria profesional enfocada en desarrollo de software, redes y soporte técnico
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-primary/20 transform md:-translate-x-px"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col md:flex-row gap-8 animate-slide-up ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1/2 md:translate-x-0 z-10 shadow-card">
                  <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75"></div>
                </div>

                {/* Content Card */}
                <Card className={`shadow-card hover:shadow-hover transition-all duration-300 ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                }`}>
                  <CardHeader>
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <Badge className={getTypeColor(exp.type)}>
                        <Briefcase className="h-3 w-3 mr-1" />
                        {exp.type}
                      </Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-1" />
                        {exp.period}
                      </div>
                    </div>
                    <CardTitle className="text-xl tech-blue">{exp.title}</CardTitle>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="font-semibold">{exp.company}</span>
                      <span className="mx-2">•</span>
                      <span>{exp.location}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <Badge 
                          key={skill} 
                          variant="outline" 
                          className="text-xs border-primary/20 hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;