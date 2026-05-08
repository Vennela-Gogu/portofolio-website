import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animations";
function Contact() {
  return (
    <motion.section
      id="contact"
      className="py-24 px-6 max-w-6xl mx-auto"
      variants={fadeInUp}
whileHover={{ scale: 1.03 }}
    >
      <h2 className="text-4xl font-bold mb-8 text-cyan-400">
        Contact
      </h2>

      <div className="space-y-4 text-lg text-gray-300">

        <p>
          Email: vennelagogu06@gmail.com
        </p>

        <p>
          GitHub:
          {" "}
          <a
            href="https://github.com/Vennela-Gogu"
            target="_blank"
            className="text-cyan-400"
          >
            github.com/Vennela-Gogu
          </a>
        </p>

        <p>
          LinkedIn:
          {" "}
          <a
            href="https://www.linkedin.com/in/vennela-gogu-0507142b6"
            target="_blank"
            className="text-cyan-400"
          >
            linkedin.com/in/vennela-gogu
          </a>
        </p>

      </div>
    </motion.section>
  );
}

export default Contact;