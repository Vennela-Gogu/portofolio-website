const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Python",
  "SQL",
  "Git",
  "GitHub",
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <h2 className="text-4xl font-bold mb-12 text-cyan-400">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-gray-700 p-6 rounded-xl text-center hover:border-cyan-400 transition"
          >
            {skill}
          </div>
        ))}

      </div>
    </section>
  );
}

export default Skills;