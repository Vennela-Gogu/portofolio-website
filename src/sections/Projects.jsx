import { motion } from "framer-motion";

import {
  fadeInUp,
  staggerContainer,
} from "../utils/animations";

const projects = [
  {
    title: "BookNest",
    description:
      "A full stack online book platform with authentication and responsive UI.",

    tech: "React, Node.js, MongoDB",

    github:
      "https://github.com/Vennela-Gogu/Book-Nest.git",
  },

  {
    title: "AI Chatbot",
    description:
      "Offline AI customer support chatbot using Ollama and Llama 3.2.",

    tech: "Python, Ollama, Llama 3.2",

    github:
      "https://github.com/Vennela-Gogu/Offline-Customer-Support-Chatbot-with-Ollama-and-Llama-3.2.git",
  },

  {
    title: "Mini SQL Engine",
    description:
      "A mini SQL database engine built in Python supporting SQL queries.",

    tech: "Python, SQL",

    github:
      "https://github.com/Vennela-Gogu/mini_sql_engine.git",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <h2 className="text-4xl font-bold mb-12 text-cyan-400">
        Projects
      </h2>

      <motion.div
        className="grid md:grid-cols-3 gap-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={fadeInUp}
            whileHover={{ scale: 1.03 }}
            className="bg-gray-900 border border-gray-700 p-6 rounded-xl"
          >
            <h3 className="text-2xl font-bold mb-4">
              {project.title}
            </h3>

            <p className="text-gray-400 mb-4">
              {project.description}
            </p>

            <p className="text-cyan-400 mb-6">
              {project.tech}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-cyan-500 text-black px-5 py-2 rounded-lg font-semibold"
            >
              View Project
            </a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Projects;