import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-foreground hover:text-primary transition-smooth font-medium">
          Dimsum Lezat
        </h1>
        
        <div className="hidden md:flex items-center gap-6">
          <a 
            href="#tentang"
            className="text-foreground hover:text-primary transition-smooth font-medium"
          >
            Tentang
          </a>
          <a 
            href="#menu"
            className="text-foreground hover:text-primary transition-smooth font-medium"
          >
            Menu
          </a>
          <a 
            href="#keunggulan"
            className="text-foreground hover:text-primary transition-smooth font-medium"
          >
            Keunggulan
          </a>
          <a 
            href="#lokasi"
            className="text-foreground hover:text-primary transition-smooth font-medium"
          >
            Lokasi
          </a>
        </div>
        
        <Button 
          variant="default"
          onClick={() => window.open('https://wa.me/6281234567890', '_blank')}
        >
          Pesan Sekarang
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
