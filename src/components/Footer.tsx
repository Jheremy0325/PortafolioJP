import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t bg-card">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center space-y-4">
          <div className="text-2xl font-bold  bg-clip-text ">
            Jheremy Ponte Martel
          </div>
          <p className="text-muted-foreground text-sm">
            Estudiante de Ingeniería de Sistemas e Informática
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>Hecho con cafe</span>
            
            <span>y mucho código</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2025 Jheremy Ponte Martel. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;