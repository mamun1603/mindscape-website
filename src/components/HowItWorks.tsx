import { motion } from "framer-motion";
import { UserPlus, MessageSquare, Palette, Rocket } from "lucide-react";

interface Step {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Subscribe & Onboard",
    description: "Choose your plan and complete a quick onboarding call. We'll learn about your brand, goals, and design needs.",
    icon: <UserPlus className="h-8 w-8" />
  },
  {
    number: "02",
    title: "Submit Requests",
    description: "Add unlimited design requests to your queue via our project management board. Prioritize what matters most.",
    icon: <MessageSquare className="h-8 w-8" />
  },
  {
    number: "03",
    title: "We Design",
    description: "Your dedicated designer works on requests one at a time, delivering high-quality designs within 24-48 hours.",
    icon: <Palette className="h-8 w-8" />
  },
  {
    number: "04",
    title: "Review & Iterate",
    description: "Review designs, request unlimited revisions, and approve when perfect. Then we move to your next request.",
    icon: <Rocket className="h-8 w-8" />
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get started in minutes and receive your first design within 48 hours
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-blue-200 to-purple-200 -z-10" />
                )}

                <div className="relative">
                  {/* Step number badge */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                    {step.number}
                  </div>

                  {/* Icon container */}
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 h-full">
                    <div className="mb-4 text-blue-600">
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional info */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="inline-flex items-center gap-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full px-8 py-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">24-48h</div>
                <div className="text-sm text-gray-600">Average Delivery</div>
              </div>
              <div className="w-px h-12 bg-gray-300" />
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">∞</div>
                <div className="text-sm text-gray-600">Revisions</div>
              </div>
              <div className="w-px h-12 bg-gray-300" />
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          </motion.div>

          {/* Team collaboration image */}
          <motion.div
            className="mt-20 relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=90"
              alt="Team working together"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h3 className="text-3xl font-bold mb-2">Collaborative Process</h3>
              <p className="text-lg text-white/90">
                We believe in transparent communication and collaborative workflows to deliver exceptional results
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}