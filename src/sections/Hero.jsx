function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="text-center max-w-3xl">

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
            className="bg-cyan-500 px-6 py-3 rounded-lg text-black font-semibold"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/vennela-gogu-0507142b6"
            target="_blank"
            className="border border-cyan-500 px-6 py-3 rounded-lg"
          >
            LinkedIn
          </a>

        </div>

      </div>
    </section>
  );
}

export default Hero;