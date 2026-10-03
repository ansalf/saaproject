import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, Download } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="contact"
      className="w-full bg-[#FAF9F6] text-[#111111] py-24 lg:py-36 px-6 md:px-12 lg:px-20 border-b border-gray-200"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: context */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#FF4500] inline-block animate-pulse" />
            <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-gray-500">
              [CONTACT & CONNECT]
            </span>
          </div>

          <h2 className="font-sans text-[clamp(28px,4vw,48px)] font-bold uppercase tracking-tight text-[#111111] leading-tight">
            LET'S CONNECT AND BUILD SOMETHING TOGETHER
          </h2>

          <p className="text-[18px] text-gray-600 leading-relaxed font-sans">
            I am currently looking for IT Project Assistant and Web Developer roles. Feel free to reach out for opportunities, collaborations, or just to say hi.
          </p>
        </motion.div>

        {/* Right: Contact Links */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/anissa-alifia-2431071b4/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-8 border border-gray-200 hover:border-black hover:shadow-md transition-all flex flex-col items-center justify-center space-y-4 group"
            >
              <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.78a1.68 1.68 0 1 0 1.68 1.68 1.69 1.69 0 0 0-1.68-1.68Z"/>
                </svg>
              </div>
              <span className="font-mono font-bold uppercase text-[14px] tracking-widest text-[#111111]">
                LinkedIn
              </span>
            </a>

            {/* Email */}
            <a
              href="mailto:anissaalifia15@gmail.com"
              className="bg-white p-8 border border-gray-200 hover:border-black hover:shadow-md transition-all flex flex-col items-center justify-center space-y-4 group"
            >
              <div className="w-16 h-16 rounded-full bg-orange-50 text-[#FF4500] flex items-center justify-center group-hover:bg-[#FF4500] group-hover:text-white transition-colors">
                <Mail size={28} />
              </div>
              <span className="font-mono font-bold uppercase text-[14px] tracking-widest text-[#111111]">
                Email
              </span>
            </a>

            {/* Phone */}
            <a
              href="tel:+6281216793838"
              className="bg-white p-8 border border-gray-200 hover:border-black hover:shadow-md transition-all flex flex-col items-center justify-center space-y-4 group"
            >
              <div className="w-16 h-16 rounded-full bg-gray-100 text-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                <Phone size={28} />
              </div>
              <span className="font-mono font-bold uppercase text-[14px] tracking-widest text-[#111111]">
                Phone
              </span>
            </a>

            {/* Download CV */}
            <a
              href="https://drive.google.com/drive/folders/1X9wett2Yx8Glqf-dT4LoaHdbfj7bAw2H?usp=sharing"
              download
              className="bg-white p-8 border border-gray-200 hover:border-black hover:shadow-md transition-all flex flex-col items-center justify-center space-y-4 group"
            >
              <div className="w-16 h-16 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                <Download size={28} />
              </div>
              <span className="font-mono font-bold uppercase text-[14px] tracking-widest text-[#111111]">
                Download CV
              </span>
            </a>

          </div>
        </motion.div>
      </div>
    </section>
  )
}