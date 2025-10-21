import ProductCard from "./ProductCard";
import hakaoImg from "@/assets/product-hakao.jpg";
import siumaiImg from "@/assets/product-siumai.jpg";
import xiaolongbaoImg from "@/assets/product-xiaolongbao.jpg";
import gyozaImg from "@/assets/product-gyoza.jpg";
import springrollImg from "@/assets/product-springroll.jpg";
import baopaoImg from "@/assets/product-baopao.jpg";

const products = [
  {
    name: "Hakao Udang",
    description: "Dimsum udang kukus dengan kulit transparan yang lembut dan isian udang segar",
    price: "Rp 25.000",
    image: hakaoImg,
  },
  {
    name: "Siumai",
    description: "Dimsum daging cincang dengan tekstur juicy dan bumbu tradisional",
    price: "Rp 20.000",
    image: siumaiImg,
  },
  {
    name: "Xiaolongbao",
    description: "Soup dumpling dengan kuah kaldu yang melimpah di dalamnya",
    price: "Rp 30.000",
    image: xiaolongbaoImg,
  },
  {
    name: "Gyoza Goreng",
    description: "Pangsit goreng renyah dengan isian daging dan sayuran pilihan",
    price: "Rp 22.000",
    image: gyozaImg,
  },
  {
    name: "Spring Roll",
    description: "Lumpia goreng crispy dengan isian sayuran segar dan udang",
    price: "Rp 18.000",
    image: springrollImg,
  },
  {
    name: "Baopao Char Siu",
    description: "Bakpao kukus lembut dengan isian daging BBQ manis khas Kanton",
    price: "Rp 15.000",
    image: baopaoImg,
  },
];

const MenuSection = () => {
  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Menu Pilihan Kami
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Setiap dimsum dibuat dengan bahan berkualitas tinggi dan resep tradisional turun-temurun
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.name} 
              className="animate-scale-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
