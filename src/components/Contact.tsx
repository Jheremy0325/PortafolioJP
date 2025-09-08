import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Download,
  MessageSquare
} from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone className="h-5 w-5" />,
      label: "Teléfono",
      value: "+51 946 313 163",
      href: "tel:+51946313163",
      color: "tech-green"
    },
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      value: "jheremiponte2016@gmail.com",
      href: "mailto:jheremiponte2016@gmail.com",
      color: "tech-blue"
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      label: "Ubicación",
      value: "Los Olivos, Lima – Perú",
      href: "#",
      color: "tech-purple"
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="h-5 w-5" />,
      label: "GitHub",
      href: "https://github.com/Jheremy0325",
      color: "tech-blue"
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jheremy-alois-ponte-martel-28061b338",
      color: "tech-cyan"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-secondary/20">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className=" bg-clip-text ">
              Contacto
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            ¿Interesado en colaborar? No dudes en contactarme para discutir 
            oportunidades laborales o proyectos tecnológicos
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <MessageSquare className="h-6 w-6 tech-blue" />
                  Información de Contacto
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((contact, index) => {
                  // estilos compartidos para que todas las cajas sean iguales
                  const wrapperClasses =
                    "flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group w-full min-h-[76px]";

                  // Layout consistente: etiqueta (pequeña) arriba, valor (negrita) debajo, alineado a la izquierda
                  const content = (
                    <>
                      <div className="p-3 rounded-full gradient-hero text-white group-hover:animate-float flex items-center justify-center">
                        {contact.icon}
                      </div>
                      <div className="flex flex-col text-left">
                        <p className="text-sm text-muted-foreground text-left">{contact.label}</p>
                        <p className={`font-semibold ${contact.color} text-left`}>{contact.value}</p>
                      </div>
                    </>
                  );

                  // Mantener Ubicación como enlace (si href === "#", no abrir)
                  if (contact.label === "Ubicación") {
                    return (
                      <a
                        key={index}
                        href={contact.href}
                        className={wrapperClasses}
                      >
                        {content}
                      </a>
                    );
                  }

                  // Teléfono y Email: botones inertes (no descargan ni navegan)
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {}}
                      aria-label={contact.label}
                      className={wrapperClasses}
                    >
                      {content}
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Redes Profesionales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="lg"
                      asChild
                      className="border-primary/20 hover:bg-primary hover:text-primary-foreground shadow-soft"
                    >
                      <a href={social.href} target="_blank" rel="noopener noreferrer">
                        {social.icon}
                        <span className="ml-2">{social.label}</span>
                      </a>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="space-y-8">
            <Card className="shadow-card hover:shadow-hover transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-center">
                  <span className=" bg-clip-text ">
                    ¿Listo para trabajar juntos?
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <p className="text-muted-foreground">
                  Estoy disponible para oportunidades laborales, proyectos freelance 
                  y colaboraciones en desarrollo de software y redes.
                </p>
                
                <div className="space-y-4">
                  <Button 
                    className="w-full gradient-hero text-white shadow-card hover:shadow-hover transition-all duration-300"
                    asChild
                  >
                    <a href="https://wa.me/51946313163?text=Hola%20quiero%20más%20información" target="_blank" rel="noopener noreferrer">
                      <Mail className="h-4 w-4 mr-2" />
                      Escríbeme por WhatsApp
                    </a>
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground shadow-soft"
                    asChild
                  >
                    <a href="/CV-JheremyPonteMartel-Septiembre.pdf" download target="_blank" rel="noopener noreferrer">
                      <Download className="h-4 w-4 mr-2" />
                      Descargar CV
                    </a>
                  </Button>
                </div>

                <div className="pt-6 border-t">
                  <h4 className="font-semibold mb-3 tech-blue">Áreas de Interés</h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {[
                      "Desarrollo Full Stack",
                      "Redes Cisco",
                      "Soporte TI",
                      "Automatización",
                      "Proyectos Web"
                    ].map((area) => (
                      <Badge 
                        key={area} 
                        variant="secondary"
                        className="bg-primary/10 text-primary"
                      >
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;