import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Sparkles, Truck, Shield, Clock, Heart } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Bahan Fresh",
    description: "Semua bahan dipilih fresh setiap hari langsung dari supplier terpercaya"
  },
  {
    icon: Sparkles,
    title: "Resep Autentik",
    description: "Menggunakan resep tradisional turun-temurun dari chef berpengalaman"
  },
  {
    icon: Truck,
    title: "Delivery Cepat",
    description: "Pengiriman express untuk area Pringsewu dengan packaging aman"
  },
  {
    icon: Shield,
    title: "Higienis & Halal",
    description: "Proses produksi yang higienis dengan standar keamanan pangan"
  },
  {
    icon: Clock,
    title: "Made to Order",
    description: "Dibuat saat Anda pesan untuk menjaga kesegaran dan kualitas"
  },
  {
    icon: Heart,
    title: "Harga Terjangkau",
    description: "Kualitas premium dengan harga yang ramah di kantong"
  }
];

const FeaturesSection = () => {
  return (
    <section id="keunggulan" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Mengapa Pilih Kami?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Komitmen kami adalah memberikan yang terbaik untuk kepuasan Anda
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className="shadow-elegant hover:shadow-hover transition-smooth group animate-scale-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
