import { FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import profile from '../assets/profile.png'

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#020617] text-white flex items-center overflow-hidden"
    >
      {/* pt-32 di mobile → clearance navbar (±96px) + ruang napas
          lg:py-20 → desktop tetap seperti sebelumnya */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full pt-32 pb-20 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              Danang
              <span className="block text-blue-400 mt-2">Arya Pratama</span>
            </h1>

            {/* Subtitle */}
            <h2 className="mt-6 text-lg md:text-2xl font-semibold text-yellow-400">
              Student • Software Developer • Instructor
            </h2>

            {/* Description */}
            <p className="mt-8 text-slate-400 text-base md:text-lg leading-6 max-w-2xl mx-auto lg:mx-0">
              Final-year Informatics student specializing in backend development,
              with professional experience at PT Bingkai Karya Nusantara and PT
              Digital Bisnis Inovasi using Laravel and PostgreSQL. Experienced
              Coding Instructor at Tagame Foundation, teaching web development,
              UI/UX design, and machine learning. Proficient in various
              programming technologies and skilled in leveraging AI agents to
              streamline development workflows, accelerate coding, and improve
              debugging efficiency.
            </p>

            {/* Social Media */}
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-4">
              <a
                href="https://instagram.com/danang.arya.pratama"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-xl border border-slate-700
                hover:border-pink-500 transition duration-300
                flex items-center justify-center hover:-translate-y-1"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/danang-arya-pratama-38839a37a"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-xl border border-slate-700
                hover:border-blue-500 transition duration-300
                flex items-center justify-center hover:-translate-y-1"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="mailto:danang.arya.pratama.23@gmail.com"
                className="w-12 h-12 rounded-xl border border-slate-700
                hover:border-cyan-400 transition duration-300
                flex items-center justify-center hover:-translate-y-1"
              >
                <FaEnvelope size={20} />
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Soft Glow */}
              <div className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-full scale-110"></div>

              {/* Image Container — mobile 220px (dari 260px) */}
              <div
                className="relative
                w-[220px] h-[220px]
                md:w-[340px] md:h-[340px]
                lg:w-[430px] lg:h-[430px]
                flex items-center justify-center"
              >
                {/* Animated Border */}
                <div
                  className="absolute inset-0 rounded-full animate-spin-slow
                  bg-[conic-gradient(#38bdf8_0deg,#38bdf8_60deg,transparent_60deg,transparent_150deg,#38bdf8_150deg,#38bdf8_220deg,transparent_220deg)]"
                ></div>

                {/* Inner Background */}
                <div className="absolute inset-[6px] rounded-full bg-[#020617]"></div>

                {/* Static Border */}
                <div className="absolute inset-[12px] rounded-full border-[5px] border-slate-800"></div>

                {/* Image — mobile 190px (dari 225px) */}
                <img
                  src={profile}
                  alt="profile"
                  className="relative z-10
                  w-[190px] h-[190px]
                  md:w-[300px] md:h-[300px]
                  lg:w-[385px] lg:h-[385px]
                  rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes spinSlow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spinSlow 7s linear infinite;
          }
        `}
      </style>
    </section>
  )
}

export default Home