import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Building2, Heart, ShoppingBag, TrendingUp } from "lucide-react";

interface Industry {
  name: string;
  icon: React.ReactNode;
  description: string;
  examples: string[];
  caseStudy: string;
  image: string;
}

interface IndustryShowcaseProps {
  onViewCaseStudy?: (industry: string) => void;
}

const industries: Industry[] = [
  {
    name: "Technology",
    icon: <Building2 className="h-8 w-8" />,
    description: "Modern, innovative designs for SaaS, apps, and tech platforms",
    examples: ["Dashboard UI", "Mobile Apps", "Landing Pages", "Product Design"],
    caseStudy: "How we helped a SaaS startup increase conversions by 240%",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80"
  },
  {
    name: "Healthcare",
    icon: <Heart className="h-8 w-8" />,
    description: "Trustworthy, accessible designs for medical and wellness brands",
    examples: ["Patient Portals", "Telemedicine Apps", "Medical Branding", "Health Tech"],
    caseStudy: "Redesigning a healthcare platform for 50K+ patients",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
  },
  {
    name: "Retail",
    icon: <ShoppingBag className="h-8 w-8" />,
    description: "Engaging, conversion-focused designs for e-commerce brands",
    examples: ["E-commerce Sites", "Product Pages", "Marketing Materials", "Brand Identity"],
    caseStudy: "Boosting online sales by 180% through strategic redesign",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
  },
  {
    name: "Finance",
    icon: <TrendingUp className="h-8 w-8" />,
    description: "Professional, secure designs for fintech and financial services",
    examples: ["Banking Apps", "Investment Platforms", "Financial Dashboards", "Compliance"],
    caseStudy: "Creating trust through design for a fintech unicorn",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
  }
];

export default function IndustryShowcase({ onViewCaseStudy }: IndustryShowcaseProps) {
  return (
    <section id="industries" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Industry Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We understand the unique design needs of your industry and deliver solutions that drive results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg text-blue-600">
                      {industry.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white">{industry.name}</h3>
                  </div>
                </div>

                <CardContent className="p-6">
                  <p className="text-gray-700 mb-4">{industry.description}</p>

                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Design Services:</p>
                    <div className="flex flex-wrap gap-2">
                      {industry.examples.map((example) => (
                        <Badge key={example} variant="secondary" className="text-xs">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-sm text-gray-600 mb-3 italic">
                      "{industry.caseStudy}"
                    </p>
                    <Button
                      variant="link"
                      className="p-0 h-auto text-blue-600"
                      onClick={() => onViewCaseStudy?.(industry.name)}
                    >
                      View Case Study →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
