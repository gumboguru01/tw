import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Smartphone, 
  Headphones, 
  Watch, 
  Tablet, 
  Battery, 
  Shield,
  Cable,
  Gamepad2
} from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Smartphones",
    icon: Smartphone,
    count: "150+ Models",
    gradient: "from-blue-500 to-purple-600"
  },
  {
    id: 2,
    name: "Accessories",
    icon: Headphones,
    count: "200+ Items",
    gradient: "from-purple-500 to-pink-600"
  },
  {
    id: 3,
    name: "Smartwatches",
    icon: Watch,
    count: "50+ Styles",
    gradient: "from-pink-500 to-red-600"
  },
  {
    id: 4,
    name: "Tablets",
    icon: Tablet,
    count: "30+ Models",
    gradient: "from-green-500 to-blue-600"
  },
  {
    id: 5,
    name: "Power Banks",
    icon: Battery,
    count: "40+ Options",
    gradient: "from-yellow-500 to-orange-600"
  },
  {
    id: 6,
    name: "Cases & Covers",
    icon: Shield,
    count: "300+ Designs",
    gradient: "from-indigo-500 to-purple-600"
  },
  {
    id: 7,
    name: "Cables & Chargers",
    icon: Cable,
    count: "100+ Types",
    gradient: "from-teal-500 to-cyan-600"
  },
  {
    id: 8,
    name: "Gaming",
    icon: Gamepad2,
    count: "25+ Items",
    gradient: "from-red-500 to-pink-600"
  }
];

const CategoryGrid = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive collection of mobile devices and accessories
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.id} 
                className="group cursor-pointer hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 bg-gradient-card border-0"
              >
                <CardContent className="p-6 text-center">
                  {/* Icon with Gradient Background */}
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${category.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Category Name */}
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  
                  {/* Item Count */}
                  <p className="text-sm text-muted-foreground mb-4">
                    {category.count}
                  </p>
                  
                  {/* Browse Button */}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300"
                  >
                    Browse
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;