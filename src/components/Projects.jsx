import { FaGlobe, FaMobile, FaClock } from 'react-icons/fa'
import queue from '../assets/Queue.png'
import historia from '../assets/Historia.png'
import chronobot from '../assets/ChronoBot.png'

const projectsData = [
  {
    title: 'BumiBaik',
    description:
      'BumiBaik is a website and application that can calculate carbon footprint usage and monitor tree planting projects. This is a project I worked on with a team at PT Bingkai Karya. My role involved the entire backend architecture.',
    image:
      'https://www.bumibaik.com/assets/bumibaiklogo2-Cy5-hJBe.png',
    tech: ['Laravel', 'React', 'PostgreSQL'],
    type: 'both', 
    links: {
      website: 'https://bumibaik.com/',
      mobile: 'https://play.google.com/store/apps/details?id=com.bumibaikmobile&pcampaignid=web_share' // ganti dengan link sebenarnya
    }
  },
  {
    title: 'Queue',
    description:
      'Queue is a ticket management website that provides ticket buying and selling services for event organizers and customers. This is a project I worked on with a team at PT Digital Bisnis Inovasi. My role involved authentication and user pages.',
    image: queue,
    tech: ['Laravel', 'PostgreSQL'],
    type: 'website',
    link: 'https://queue.dbi-project.my.id/',
  },
  {
    title: 'Historian',
    description:
      'Historian is an interactive history learning app and website. It features the ability to read and create articles, gamification through quizzes and rankings, as well as notifications for historical events based on the date. I developed this application independently as a reflection of my passion for history.',
    image: historia,
    tech: ['Golang', 'React', 'PostgreSQL'],
    type: 'coming-soon',
  },
  {
    title: 'ChronoBot',
    description:
      'ChronoBot is a mobile puzzle-platformer game where users control a robot character that must use time manipulation abilities to overcome obstacles. I created this game myself as my college final project.',
    image: chronobot,
    tech: ['Unity'],
    type: 'coming-soon',
  },
]

function Projects() {
  const getButtonConfig = (type) => {
    switch(type) {
      case 'website':
        return {
          icon: <FaGlobe size={14} />,
          label: 'Website',
          bgColor: 'bg-blue-500 hover:bg-blue-600'
        }
      case 'mobile':
        return {
          icon: <FaMobile size={14} />,
          label: 'Mobile',
          bgColor: 'bg-green-500 hover:bg-green-600'
        }
      case 'both':
        return {
          icon: <FaGlobe size={14} />,
          label: 'Website',
          bgColor: 'bg-blue-500 hover:bg-blue-600',
          hasBoth: true
        }
      case 'coming-soon':
        return {
          icon: <FaClock size={14} />,
          label: 'Coming Soon',
          bgColor: 'bg-yellow-500 hover:bg-yellow-600'
        }
      default:
        return {
          icon: <FaGlobe size={14} />,
          label: 'Website',
          bgColor: 'bg-blue-500 hover:bg-blue-600'
        }
    }
  }

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-[0.3em] font-semibold">
            Projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => {
            const buttonConfig = getButtonConfig(project.type)
            
            return (
              <div
                key={index}
                className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-blue-400 hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-slate-800 px-4 py-2 rounded-xl text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Tombol */}
                  <div className="mt-6 flex gap-3">
                    {project.type === 'both' ? (
                      // Tampilkan dua tombol untuk website dan mobile
                      <>
                        <a
                          href={project.links.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-xl transition duration-300 text-sm font-medium`}
                        >
                          <FaGlobe size={14} />
                          Website
                        </a>
                        <a
                          href={project.links.mobile}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-xl transition duration-300 text-sm font-medium`}
                        >
                          <FaMobile size={14} />
                          Mobile
                        </a>
                      </>
                    ) : project.type !== 'coming-soon' ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 ${buttonConfig.bgColor} px-4 py-2 rounded-xl transition duration-300 text-sm font-medium`}
                      >
                        {buttonConfig.icon}
                        {buttonConfig.label}
                      </a>
                    ) : (
                      <button
                        disabled
                        className={`inline-flex items-center gap-2 ${buttonConfig.bgColor} px-4 py-2 rounded-xl opacity-70 cursor-not-allowed text-sm font-medium`}
                      >
                        {buttonConfig.icon}
                        {buttonConfig.label}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects