import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Wijaya",
    role: "Food Blogger",
    image: "SW",
    rating: 5,
    comment: "Dimsum terenak yang pernah saya coba! Hakao-nya juicy dan kulitnya tipis banget. Rasanya benar-benar autentik seperti di Hong Kong!"
  },
  {
    name: "Budi Santoso",
    role: "Pengusaha",
    image: "BS",
    rating: 5,
    comment: "Sudah langganan 2 tahun! Selalu fresh dan konsisten rasanya. Xiaolongbao-nya juara, kuahnya melimpah dan dagingnya empuk."
  },
  {
    name: "Linda Chen",
    role: "Ibu Rumah Tangga",
    image: "LC",
    rating: 5,
    comment: "Anak-anak saya suka banget! Harganya juga reasonable untuk kualitas premium seperti ini. Delivery-nya cepat dan packaging rapi."
  },
  {
    name: "Andi Pratama",
    role: "Karyawan",
    image: "AP",
    rating: 5,
    comment: "Gyoza gorengnya crispy di luar, juicy di dalam. Perfect untuk camilan sore atau makan malam. Highly recommended!"
  },
  {
    name: "Maya Putri",
    role: "Mahasiswa",
    image: "MP",
    rating: 5,
    comment: "Enak banget dan porsinya pas! Siumai-nya flavorful, bumbunya meresap sempurna. Jadi langganan buat nongkrong sama teman."
  },
  {
    name: "David Tan",
    role: "Chef",
    image: "DT",
    rating: 5,
    comment: "Sebagai sesama chef, saya apresiasi kualitas dan konsistensi rasa. Teknik pembuatannya authentic dan bahan-bahannya premium!"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Kata Pelanggan Kami
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ribuan pelanggan puas telah merasakan kelezatan dimsum kami
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name}
              className="shadow-elegant hover:shadow-hover transition-smooth animate-scale-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                
                <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
