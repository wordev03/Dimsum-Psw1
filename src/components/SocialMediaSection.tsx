import { Card, CardContent } from "@/components/ui/card";
import { Instagram, Facebook } from "lucide-react";

const SocialMediaSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Ikuti Kami di Social Media
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dapatkan update menu terbaru, promo spesial, dan tips kuliner dimsum
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <Card className="shadow-elegant hover:shadow-hover transition-smooth group cursor-pointer animate-scale-in">
            <a 
              href="https://www.tiktok.com/@dimsumlezat" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block"
            >
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#00f2ea] to-[#ff0050] flex items-center justify-center group-hover:scale-110 transition-smooth">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-foreground">TikTok</h3>
                <p className="text-muted-foreground mb-4">@dimsumlezat</p>
                <p className="text-sm text-muted-foreground">Video resep & behind the scenes</p>
              </CardContent>
            </a>
          </Card>
          
          <Card className="shadow-elegant hover:shadow-hover transition-smooth group cursor-pointer animate-scale-in" style={{animationDelay: '0.1s'}}>
            <a 
              href="https://www.instagram.com/dimsumlezat" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block"
            >
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center group-hover:scale-110 transition-smooth">
                  <Instagram className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-foreground">Instagram</h3>
                <p className="text-muted-foreground mb-4">@dimsumlezat</p>
                <p className="text-sm text-muted-foreground">Foto menu & promo terbaru</p>
              </CardContent>
            </a>
          </Card>
          
          <Card className="shadow-elegant hover:shadow-hover transition-smooth group cursor-pointer animate-scale-in" style={{animationDelay: '0.2s'}}>
            <a 
              href="https://www.facebook.com/dimsumlezat" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block"
            >
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#1877f2] to-[#0c5ebd] flex items-center justify-center group-hover:scale-110 transition-smooth">
                  <Facebook className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-foreground">Facebook</h3>
                <p className="text-muted-foreground mb-4">Dimsum Lezat Official</p>
                <p className="text-sm text-muted-foreground">Update & event spesial</p>
              </CardContent>
            </a>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SocialMediaSection;
