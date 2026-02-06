import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Marketing Channels",
    skills: ["ATL Marketing", "BTL Marketing", "Digital Marketing", "PR & Communications", "Trade Marketing", "Visual Merchandising"]
  },
  {
    title: "Strategic Expertise",
    skills: ["Brand Strategy", "Campaign Planning", "Market Research", "Competitive Analysis", "Budget Management", "ROI Optimization"]
  },
  {
    title: "Creative & Content",
    skills: ["Brand Storytelling", "Content Strategy", "Creative Direction", "Visual Identity", "Copywriting", "Campaign Concepts"]
  },
  {
    title: "Leadership & Operations",
    skills: ["Team Management", "Cross-functional Leadership", "Stakeholder Management", "Project Management", "Vendor Relations", "Performance Tracking"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gold-underline inline-block">
            Expertise
          </h2>
          <p className="text-muted-foreground mt-8 max-w-2xl">
            Comprehensive marketing capabilities spanning strategy, execution, and leadership.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className="card-elegant"
            >
              <h3 className="text-lg font-semibold mb-6 text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: catIndex * 0.1 + skillIndex * 0.05 }}
                    className="px-4 py-2 bg-muted/50 border border-border rounded-lg text-sm text-foreground hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
