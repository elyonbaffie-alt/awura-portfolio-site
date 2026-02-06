import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Lead Strategist",
    company: "Loom And Hue Africa",
    period: "Feb 2025 - Present",
    location: "Greater Accra Region, Ghana · Remote",
    description: "Playing a pivotal role in crafting compelling brand narratives through 360 integrated marketing communications. Focus on blending strategy, creativity, and cultural insights to develop impactful campaigns.",
    skills: ["Brand Management", "Brand Marketing", "Strategic Planning", "Creative Direction"]
  },
  {
    title: "Brands Marketing Manager",
    company: "Somotex Ghana Limited",
    period: "Feb 2025 - Present",
    location: "Ghana · On-site",
    description: "Develop 360 degrees strategies and marketing campaigns (Digital, ATL, BTL, PR and trade) to promote Somotex's brands like Bruhm, Tamashi and Haier in Ghana.",
    highlights: [
      "Develop local marketing plan and budget for CEHA product promotion and sell-out across owned and modern trade stores",
      "Leading and managing the marketing team by providing guidance, support, and performance feedback",
      "Fostering a collaborative and creative work environment, promoting teamwork and knowledge sharing",
      "Monitoring market trends and analyzing consumer behavior to inform marketing initiatives",
      "Conducting market research and competitive analysis to identify opportunities for growth"
    ],
    skills: ["Brand Management", "Brand Marketing", "Trade Marketing", "Digital Strategy", "Team Leadership"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gold-underline inline-block">
            Experience
          </h2>
          <p className="text-muted-foreground mt-8 max-w-2xl">
            A journey of strategic leadership and innovative marketing excellence across leading organizations.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title + exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-elegant relative"
            >
              {/* Timeline connector */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />
              
              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center relative z-10">
                    <Briefcase className="w-7 h-7 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{exp.description}</p>

                  {exp.highlights && (
                    <ul className="space-y-2 mb-4">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs font-medium bg-secondary/50 text-secondary-foreground rounded-full border border-border"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
