import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animations";

function Hero() {
  return (
    <motion.section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="absolute inset-0 overflow-hidden -z-10">

        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>

      </div>

      <div className="text-center max-w-3xl mx-auto">

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Hi, I'm <span className="text-cyan-400">Vennela</span>
        </h1>

        <h2 className="text-2xl md:text-4xl font-semibold text-gray-300 mb-6">
          Full Stack Developer
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          I build responsive full stack web applications
          using React, Node.js, MongoDB, Python, and modern web technologies.
        </p>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">

          <a
            href="https://github.com/Vennela-Gogu"
            target="_blank"
            rel="noreferrer"
            className="bg-cyan-500 px-6 py-3 rounded-lg text-black font-semibold"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/vennela-gogu-0507142b6"
            target="_blank"
            rel="noreferrer"
            className="border border-cyan-500 px-6 py-3 rounded-lg"
          >
            LinkedIn
          </a>

        </div>

      </div>
    </motion.section>
  );
}

export default Hero;