import { useState } from 'react'
import { FaGlobe, FaMobile, FaClock } from 'react-icons/fa'
import queue from '../assets/Queue.png'
import historia from '../assets/Historia.png'
import chronobot from '../assets/ChronoBot.png'

const projectsData = [
  {
    title: 'BumiBaik',
    description:
      'BumiBaik is a website and application that can calculate carbon footprint usage and monitor tree planting projects. This is a project I worked on with a team at PT Bingkai Karya. My role involved the entire backend architecture.',
    image: 'https://www.bumibaik.com/assets/bumibaiklogo2-Cy5-hJBe.png',
    tech: ['Laravel', 'React', 'PostgreSQL'],
    // Punya website & mobile, dua-duanya sudah jadi
    links: {
      website: 'https://bumibaik.com/',
      mobile:
        'https://play.google.com/store/apps/details?id=com.bumibaikmobile&pcampaignid=web_share',
    },
  },
  {
    title: 'Queue',
    description:
      'Queue is a ticket management website that provides ticket buying and selling services for event organizers and customers. This is a project I worked on with a team at PT Digital Bisnis Inovasi. My role involved authentication and user pages.',
    image: queue,
    tech: ['Laravel', 'PostgreSQL'],
    // WEB ONLY — tidak ada key mobile → tombol mobile tidak akan muncul
    links: {
      website: 'https://queue.dbi-project.my.id/',
    },
  },
  {
    title: 'Dann Historian',
    description:
      'Dann Historian is an interactive history learning app and website. It features the ability to read and create articles, gamification through quizzes and rankings, as well as notifications for historical events based on the date. I developed this application independently as a reflection of my passion for history.',
    image: historia,
    tech: ['Golang', 'React', 'PostgreSQL'],
    // Rencana web + mobile, dua-duanya belum jadi
    links: {
      website: null,
      mobile: null,
    },
  },
  {
    title: 'ChronoBot',
    description:
      'ChronoBot is a mobile puzzle-platformer game where users control a robot character that must use time manipulation abilities to overcome obstacles. I created this game myself as my college final project.',
    image: chronobot,
    tech: ['Unity'],
    // MOBILE ONLY — tidak ada key website → tombol website tidak muncul
    links: {
      mobile: null,
    },
  },
]

function PlatformButton({ type, href }) {
  const [showSoon, setShowSoon] = useState(false)
  const isWebsite = type === 'website'
  const Icon = isWebsite ? FaGlobe : FaMobile
  const label = isWebsite ? 'Website' : 'Mobile'
  const activeClass = isWebsite
    ? 'bg-blue-500 hover:bg-blue-600'
    : 'bg-green-500 hover:bg-green-600'

  // Sudah jadi → link aktif
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 ${activeClass} px-4 py-2 rounded-xl transition duration-300 text-sm font-medium`}
      >
        <Icon size={14} />
        {label}
      </a>
    )
  }

  // Belum jadi → tombol tampil, "Coming Soon" muncul setelah diklik
  return (
    <div className="flex flex-col gap-1">
      <button
        onClick={() => setShowSoon(true)}
        className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-xl transition duration-300 text-sm font-medium"
      >
        <Icon size={14} />
        {label}
      </button>
      {showSoon && (
        <span className="inline-flex items-center gap-1 text-yellow-400 text-xs">
          <FaClock size={10} />
          Coming Soon
        </span>
      )}
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-[0.3em] font-semibold">
            Projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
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
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>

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

                {/* Tombol hanya dirender kalau platform memang jadi target */}
                <div className="mt-6 flex flex-wrap gap-3">
                  {'website' in project.links && (
                    <PlatformButton
                      type="website"
                      href={project.links.website}
                    />
                  )}
                  {'mobile' in project.links && (
                    <PlatformButton
                      type="mobile"
                      href={project.links.mobile}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects