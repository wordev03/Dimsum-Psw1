import { Card, CardContent } from "@/components/ui/card";
import { ChefHat, Award, Users, Clock } from "lucide-react";
import about1 from "@/assets/about-1.jpg";
import about2 from "@/assets/about-2.jpg";
import about3 from "@/assets/about-3.jpg";
import about4 from "@/assets/about-4.jpg";

const stats = [
  {
    icon: ChefHat,
    value: "10+",
    label: "Tahun Pengalaman"
  },
  {
    icon: Award,
    value: "50+",
    label: "Menu Spesial"
  },
  {
    icon: Users,
    value: "10K+",
    label: "Pelanggan Setia"
  },
  {
    icon: Clock,
    value: "100%",
    label: "Fresh Daily"
  }
];

const AboutSection = () => {
  return (
    <section id="tentang" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Tentang Dimsum Lezat
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Dimsum Lezat didirikan dengan misi menghadirkan cita rasa dimsum autentik khas Kanton 
              ke Indonesia. Dengan resep turun-temurun dan bahan-bahan berkualitas premium, kami 
              berkomitmen memberikan pengalaman kuliner terbaik untuk setiap pelanggan.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              Setiap dimsum dibuat fresh setiap hari oleh chef berpengalaman yang telah menguasai 
              teknik memasak tradisional. Kami hanya menggunakan bahan-bahan segar pilihan untuk 
              memastikan kualitas dan kelezatan di setiap gigitan.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={stat.label} className="shadow-elegant animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardContent className="p-6 text-center">
                    <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 animate-fade-in">
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden shadow-elegant">
                <img 
                  src={about1} 
                  alt="Interior Restoran Dimsum Lezat" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-elegant">
                <img 
                  src={about2} 
                  alt="Proses Pembuatan Dimsum" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-elegant">
                <img 
                  src={about3} 
                  alt="Bahan Dimsum Fresh" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-lg overflow-hidden shadow-elegant">
                <img 
                  src={about4} 
                  alt="Dimsum Panas Mengepul" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
