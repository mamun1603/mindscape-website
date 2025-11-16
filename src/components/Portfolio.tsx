import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface PortfolioItem {
  category: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

interface PortfolioProps {
  onViewProject?: (category: string) => void;
}

const portfolioItems: PortfolioItem[] = [
  {
    category: "Tobacco",
    title: "Premium Tobacco Brand Redesign",
    description: "Complete brand identity and packaging design for a luxury tobacco company",
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=1200&q=90",
    tags: ["Branding", "Packaging", "Print Design"]
  },
  {
    category: "Tobacco",
    title: "Tobacco Retail Experience",
    description: "Modern retail space design and customer experience strategy",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=90",
    tags: ["Retail Design", "UX Strategy", "Visual Identity"]
  },
  {
    category: "Telecom",
    title: "5G Network Campaign",
    description: "Multi-channel marketing campaign for nationwide 5G rollout",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=90",
    tags: ["Marketing", "Digital Design", "Campaign"]
  },
  {
    category: "Telecom",
    title: "Mobile App Redesign",
    description: "Complete UX/UI overhaul for telecom provider's mobile application",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=90",
    tags: ["Mobile App", "UI/UX", "Product Design"]
  },
  {
    category: "FMCG",
    title: "Consumer Goods Packaging",
    description: "Sustainable packaging design for leading FMCG brand portfolio",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=90",
    tags: ["Packaging", "Sustainability", "Brand Design"]
  },
  {
    category: "FMCG",
    title: "Food & Beverage Launch",
    description: "Product launch strategy and visual identity for new beverage line",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=1200&q=90",
    tags: ["Product Launch", "Branding", "Marketing"]
  }
];

export default function Portfolio({ onViewProject }: PortfolioProps) {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our work across diverse industries including Tobacco, Telecom, and FMCG
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={`${item.category}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group h-full">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-gray-900 hover:bg-white">
                      {item.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button
                    variant="link"
                    className="p-0 h-auto text-blue-600 group-hover:text-blue-700"
                    onClick={() => onViewProject?.(item.category)}
                  >
                    View Project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Strategy Meeting Image Section */}
        <motion.div
          className="mt-20 grid md:grid-cols-2 gap-8 items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Strategic Collaboration
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              We work closely with your team to understand your vision and deliver designs that exceed expectations. Our collaborative approach ensures every project aligns with your business goals.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              onClick={() => onViewProject?.("consultation")}
            >
              Schedule a Strategy Session
            </Button>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=90"
              alt="Team strategy meeting"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
