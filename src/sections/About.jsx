import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animations";
import profile from "../assets/profile.webp";

function About() {
  return (
    <motion.section
      id="about"
      className="py-24 px-6 max-w-6xl mx-auto"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">

        <div className="flex justify-center">
          <img
            src={profile}
            alt="Vennela Profile"
            className="w-72 h-72 object-cover rounded-3xl border-4 border-cyan-400 shadow-xl"
            loading="lazy"
          />
        </div>

        <div>
          <h2 className="text-4xl font-bold mb-6 text-cyan-400">
            About Me
          </h2>

          <p className="text-gray-300 leading-8 text-lg">
            I am a Full Stack Developer passionate about building modern web
            applications and solving real-world problems. I work with both
            frontend and backend technologies including React, Node.js,
            MongoDB, Express.js, Python, and SQL.
          </p>

          <p className="text-gray-400 leading-8 text-lg mt-4">
            I enjoy creating responsive user interfaces, backend systems,
            and AI-powered applications while continuously learning new
            technologies and improving my development skills.
          </p>
        </div>

      </div>
    </motion.section>
  );
}

export default About;