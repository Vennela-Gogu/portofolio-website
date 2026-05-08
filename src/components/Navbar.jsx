function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-cyan-400">
          Vennela
        </h1>

        <ul className="flex gap-6 text-sm md:text-base">
          <li><a href="#home" aria-label="Go to Home page">Home</a></li>
          <li><a href="#about" aria-label="Go to About section">About</a></li>
          <li><a href="#skills" aria-label="Go to Skills section">Skills</a></li>
          <li><a href="#projects" aria-label="Go to Projects section">Projects</a></li>
          <li><a href="#contact" aria-label="Go to Contact section">Contact</a></li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;