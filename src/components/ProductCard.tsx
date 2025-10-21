import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { MessageCircle } from "lucide-react";

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
}

const ProductCard = ({ name, description, price, image }: ProductCardProps) => {
  const handleOrder = () => {
    const message = `Halo, saya ingin memesan ${name}`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <Card className="overflow-hidden shadow-elegant hover:shadow-hover transition-smooth group">
      <div className="aspect-square overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
        />
      </div>
      
      <CardContent className="p-6">
        <h3 className="text-2xl font-bold mb-2 text-foreground">{name}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        <p className="text-3xl font-bold text-primary">{price}</p>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Button 
          className="w-full bg-green-600 hover:bg-green-700"
          onClick={handleOrder}
        >
          <MessageCircle className="mr-2 h-4 w-4" />
          Pesan Sekarang
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
