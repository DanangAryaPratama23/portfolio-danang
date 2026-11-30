import { motion } from 'framer-motion'

const skillsData = [
  {
    category: 'Front-End',
    skills: [
      { name: 'React JS', width: '90%' },
      { name: 'Next JS', width: '90%' },
      { name: 'Tailwind CSS', width: '88%' },
      { name: 'Bootstrap', width: '90%' },
    ],
  },
  {
    category: 'Back-End',
    skills: [
      { name: 'Laravel', width: '95%' },
      { name: 'Go', width: '90%' },
    ],
  },
  {
    category: 'Mobile',
    skills: [
      { name: 'React Native', width: '85%' },
      { name: 'Kotlin', width: '85%' },
    ],
  },
  {
    category: 'Game Development',
    skills: [{ name: 'Unity', width: '85%' }],
  },
  {
    category: 'Database',
    skills: [
      { name: 'MySQL', width: '88%' },
      { name: 'PostgreSQL', width: '90%' },
    ],
  },
  {
    category: 'UI/UX',
    skills: [{ name: 'Figma', width: '80%' }],
  },
  {
    category: 'Editing',
    skills: [
      { name: 'Canva', width: '90%' },
      { name: 'Adobe Photoshop', width: '75%' },
      { name: 'Capcut', width: '90%' },
    ],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 bg-slate-950 border-t border-slate-900"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-[0.3em] font-semibold">
            Skills
          </p>
        </div>

        {/* Skills Category */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillsData.map((category, index) => (
            <div
              key={index}
              className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-8 hover:border-blue-400 transition duration-300"
            >
              {/* Category Title */}
              <h3 className="text-2xl font-bold mb-8 text-blue-400">
                {category.category}
              </h3>

              {/* Skill Items */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    {/* Skill Name */}
                    <p className="text-slate-200 font-medium mb-3">
                      {skill.name}
                    </p>

                    {/* Progress Bar */}
                    <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.width }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-blue-500 to-yellow-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills