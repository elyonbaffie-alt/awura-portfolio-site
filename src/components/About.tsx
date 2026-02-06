import { motion } from "framer-motion";
import { Target, Lightbulb, TrendingUp, Users } from "lucide-react";

const highlights = [
  {
    icon: Target,
    title: "Strategic Vision",
    description: "Data-driven marketing strategies that align with business objectives"
  },
  {
    icon: Lightbulb,
    title: "Creative Storytelling",
    description: "Compelling brand narratives that resonate with diverse audiences"
  },
  {
    icon: TrendingUp,
    title: "Growth Driver",
    description: "Proven track record of elevating brand equity and market performance"
  },
  {
    icon: Users,
    title: "Team Leadership",
    description: "Cross-functional collaboration driving cohesive marketing excellence"
  }
];

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 gold-underline inline-block">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mt-8">
            I am a Brand Marketing Professional with extensive experience leading 360° integrated 
            marketing campaigns across ATL, BTL, PR, digital, visual merchandising, and trade marketing. 
            Skilled in brand storytelling, digital strategy, and cross-functional leadership, I consistently 
            achieve brand objectives and elevate brand equity through data-driven, impactful, and 
            market-relevant campaigns.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mt-4">
            With a Master's degree in International Marketing and Communication, I bring a strong 
            track record in strategic partnerships, creative storytelling, and leveraging analytics 
            to optimize campaigns across diverse platforms. I am an adaptable leader dedicated to 
            achieving industry authority and measurable business outcomes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-elegant group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
