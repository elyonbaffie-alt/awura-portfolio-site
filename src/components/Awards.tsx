import { motion } from "framer-motion";
import { Award, Star, Trophy } from "lucide-react";
import awuraImage from "@/assets/awura.jpg";

const Awards = () => {
  return (
    <section id="awards" className="section-padding bg-muted/30 overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gold-underline inline-block">
            Recognition
          </h2>
          <p className="text-muted-foreground mt-8 max-w-2xl">
            Honored for making a lasting impact in the marketing industry and beyond.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Main Award Card */}
          <div className="card-elegant border-primary/30 relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
              {/* Content */}
              <div className="order-2 lg:order-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Ghana Women Awards 2025</p>
                    <p className="text-primary font-medium">GWA 25</p>
                  </div>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Change Maker Award
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  Recognized as a dynamic force in public relations and marketing, consistently 
                  challenging norms, elevating industry standards, and shaping inclusive campaigns 
                  that empower women across Ghana. This award honors visionary leadership, 
                  relentless drive, and transformative impact in inspiring young women to dream 
                  boldly and achieve greatly.
                </p>

                <div className="flex items-center gap-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Catalyst for Progress • Champion of Equity • Beacon of Hope
                  </span>
                </div>
              </div>

              {/* Image */}
              <div className="order-1 lg:order-2">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-xl" />
                  <img
                    src={awuraImage}
                    alt="Awurakua receiving the Change Maker Award at Ghana Women Awards 2025"
                    className="relative rounded-2xl w-full h-auto max-h-[400px] object-cover object-top shadow-2xl"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-background/80 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-primary" />
                      <span className="text-sm font-medium">Ghana Women Awards 2025</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Awards;
