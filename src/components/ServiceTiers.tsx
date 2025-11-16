import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  industries: string[];
  popular?: boolean;
}

interface ServiceTiersProps {
  onSelectPlan?: (planName: string) => void;
}

const tiers: ServiceTier[] = [
  {
    name: "Single Request",
    price: "$800",
    description: "Perfect for startups and small businesses",
    features: [
      "1 active request at a time",
      "48-hour delivery",
      "Unlimited revisions",
      "Dedicated designer",
      "Slack communication",
      "Pause or cancel anytime"
    ],
    industries: ["Tech", "Retail"]
  },
  {
    name: "Double Request",
    price: "$1,500",
    description: "Ideal for growing companies",
    features: [
      "2 active requests at a time",
      "24-hour delivery",
      "Unlimited revisions",
      "Senior designer",
      "Priority support",
      "Brand guidelines included",
      "Pause or cancel anytime"
    ],
    industries: ["Healthcare", "Finance", "Tech"],
    popular: true
  },
  {
    name: "Unlimited",
    price: "$5,000",
    description: "For large organizations with high volume needs",
    features: [
      "Unlimited active requests",
      "12-hour delivery",
      "Unlimited revisions",
      "Design team assigned",
      "24/7 priority support",
      "Brand strategy consultation",
      "Dedicated account manager",
      "Custom integrations"
    ],
    industries: ["All Industries"]
  }
];

export default function ServiceTiers({ onSelectPlan }: ServiceTiersProps) {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your needs. All plans include unlimited design requests and revisions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="h-full"
            >
              <Card className={`h-full flex flex-col relative ${tier.popular ? 'border-blue-500 border-2 shadow-xl' : ''}`}>
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="pb-8">
                  <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                  <CardDescription className="text-base">{tier.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-5xl font-bold text-gray-900">{tier.price}</span>
                    <span className="text-gray-600">/month</span>
                  </div>
                </CardHeader>

                <CardContent className="flex-grow">
                  <div className="space-y-4 mb-6">
                    {tier.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Best for:</p>
                    <div className="flex flex-wrap gap-2">
                      {tier.industries.map((industry) => (
                        <Badge key={industry} variant="secondary">
                          {industry}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full"
                    variant={tier.popular ? "default" : "outline"}
                    size="lg"
                    onClick={() => onSelectPlan?.(tier.name)}
                  >
                    Get Started
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}