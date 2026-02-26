import { motion } from "framer-motion";
import editorImg from "../assets/sachi.png";

export default function About() {
  return (
    <section className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src={editorImg}
            alt="Video Editor"
            className="w-72 h-72 object-cover rounded-2xl border border-white/10 shadow-2xl"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-gray-300 leading-relaxed mb-4">
            Hi, I'm <span className="text-red-500 font-semibold">Sachin</span>,
            a passionate video editor specializing in cinematic storytelling,
            YouTube content, Instagram reels, and high-impact ads.
          </p>

          <p className="text-gray-400 leading-relaxed mb-6">
            With a strong eye for detail and pacing, I help creators and brands
            transform raw footage into engaging visual stories that capture
            attention and drive results.
          </p>

          {/* Stats */}
          <div className="flex gap-8">
            <div>
              <h3 className="text-2xl font-bold text-red-500">3+</h3>
              <p className="text-gray-400 text-sm">Years Experience</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-red-500">100+</h3>
              <p className="text-gray-400 text-sm">Projects Edited</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-red-500">50+</h3>
              <p className="text-gray-400 text-sm">Happy Clients</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}