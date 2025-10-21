import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-dimsum.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 gradient-hero opacity-80"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10 text-center text-primary-foreground">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          Dimsum Premium<br />Cita Rasa Autentik
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-light animate-fade-in" style={{animationDelay: '0.2s'}}>
          Nikmati kelezatan dimsum tradisional dengan bahan pilihan berkualitas tinggi
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{animationDelay: '0.4s'}}>
          <Button 
            size="lg"
            variant="secondary"
            className="text-lg px-8 py-6 shadow-elegant hover:shadow-hover transition-smooth"
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Lihat Menu
          </Button>
          
          <Button 
            size="lg"
            className="text-lg px-8 py-6 bg-green-600 hover:bg-green-700 text-white shadow-elegant hover:shadow-hover transition-smooth"
            onClick={() => window.open('https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20memesan%20dimsum', '_blank')}
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Pesan via WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
