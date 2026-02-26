import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState } from "react";

export default function MagneticPlayButton() {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * 0.3;
    const deltaY = (e.clientY - centerY) * 0.3;

    x.set(deltaX);
    y.set(deltaY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      {/* Outer Ripple Rings */}
      <motion.div
        className="absolute"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.4, 0, 0.4],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeOut",
        }}
      >
        <div className="w-32 h-32 rounded-full border-2 border-red-500/50" />
      </motion.div>

      <motion.div
        className="absolute"
        animate={{
          scale: [1, 1.6, 1],
          opacity: [0.3, 0, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeOut",
          delay: 0.5,
        }}
      >
        <div className="w-32 h-32 rounded-full border-2 border-pink-500/40" />
      </motion.div>

      {/* Main Button Container */}
      <motion.div
        style={{ x: springX, y: springY }}
        className="relative"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-red-500 to-pink-500 blur-xl opacity-60"
          animate={{
            scale: isHovered ? [1, 1.2, 1] : 1,
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        />

        {/* Glass Background */}
        <motion.div
          className="relative w-20 h-20 rounded-full backdrop-blur-md bg-gradient-to-br from-red-500/90 via-pink-500/90 to-red-600/90 flex items-center justify-center shadow-2xl"
          animate={{
            boxShadow: isHovered
              ? [
                  "0 0 20px rgba(239, 68, 68, 0.6)",
                  "0 0 40px rgba(236, 72, 153, 0.8)",
                  "0 0 20px rgba(239, 68, 68, 0.6)",
                ]
              : "0 0 20px rgba(239, 68, 68, 0.4)",
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          {/* Inner Border Ring */}
          <div className="absolute inset-1 rounded-full border border-white/30" />

          {/* Play Icon with Animation */}
          <motion.div
            className="relative z-10"
            animate={{
              x: isHovered ? [0, 2, 0] : 0,
            }}
            transition={{
              duration: 0.6,
              repeat: isHovered ? Infinity : 0,
            }}
          >
            <svg
              className="w-8 h-8 text-white drop-shadow-lg"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </motion.div>

          {/* Shine Effect */}
          <motion.div
            className="absolute inset-0 rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? [0, 1, 0] : 0 }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{
                x: ["-200%", "200%"],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </motion.div>

          {/* Particle Effects */}
          {isHovered && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  initial={{
                    x: 0,
                    y: 0,
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={{
                    x: Math.cos((i * Math.PI * 2) / 8) * 40,
                    y: Math.sin((i * Math.PI * 2) / 8) * 40,
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </>
          )}
        </motion.div>

        {/* Rotating Border */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="w-full h-full rounded-full border-2 border-transparent border-t-white/30 border-r-white/20" />
        </motion.div>
      </motion.div>

      {/* Text Label */}
      <motion.div
        className="absolute"
        style={{ y: 60 }}
        initial={{ opacity: 0, y: 70 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          y: isHovered ? 60 : 70,
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="px-4 py-2 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
          <span className="text-white text-sm font-semibold">Play Video</span>
        </div>
      </motion.div>

      {/* Progress Circle (Optional - shows on hover) */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <svg className="w-28 h-28 -rotate-90">
          <circle
            cx="56"
            cy="56"
            r="52"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2"
            fill="none"
          />
          <motion.circle
            cx="56"
            cy="56"
            r="52"
            stroke="url(#gradient)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0 }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              strokeDasharray: "1 1",
            }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </div>
  );
}