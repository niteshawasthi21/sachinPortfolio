import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import ReactPlayer from "react-player";
import VideoModal from "./VideoModal";
import MagneticPlayButton from "./MagneticPlayButton";
import VideoCardSkeleton from "./VideoCardSkeleton";

const videos = [
  {
    id: 1,
    title: "Travel Cinematic",
    category: "Travel",
    duration: "2:45",
    views: "125K",
    thumbnail:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    videoUrl: "https://youtube.com/shorts/8DW9e-KnDhk?si=QJABqf1IgzoEkUoQ",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "YouTube Vlog Edit",
    category: "Vlog",
    duration: "3:20",
    views: "89K",
    thumbnail:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    videoUrl: "https://youtube.com/shorts/BTSlQ6FI2bM?si=uzfS0T7dByGX4sJL",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "Commercial Ad",
    category: "Commercial",
    duration: "1:30",
    views: "200K",
    thumbnail:
      "https://images.unsplash.com/photo-1495567720989-cebdbdd97913",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    color: "from-orange-500 to-red-500",
  },
  {
    id: 4,
    title: "Wedding Highlights",
    category: "Wedding",
    duration: "4:15",
    views: "156K",
    thumbnail:
      "https://images.unsplash.com/photo-1519741497674-611481863552",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    color: "from-rose-500 to-pink-500",
  },
  {
    id: 5,
    title: "Product Showcase",
    category: "Product",
    duration: "1:45",
    views: "92K",
    thumbnail:
      "https://images.unsplash.com/photo-1526738549149-8e07eca6c147",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    color: "from-green-500 to-emerald-500",
  },
  {
    id: 6,
    title: "Music Video",
    category: "Music",
    duration: "3:50",
    views: "310K",
    thumbnail:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    color: "from-violet-500 to-purple-500",
  },
];

export default function FeaturedWork() {
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const categories = ["All", "Travel", "Vlog", "Commercial", "Wedding", "Product", "Music"];

  const filteredVideos = filter === "All"
    ? videos
    : videos.filter(video => video.category === filter);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-6 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Header Section */}
      <motion.div
        style={{ opacity, scale }}
        className="text-center mb-16"
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full mb-6"
        >
          <motion.div
            className="w-2 h-2 bg-red-500 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
          <span className="text-sm font-semibold text-red-500 uppercase tracking-wider">
            Portfolio
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Featured
          </span>{" "}
          <span className="bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            Work
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg max-w-2xl mx-auto"
        >
          Explore our portfolio of cinematic edits and creative storytelling
        </motion.p>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="h-1 w-24 bg-gradient-to-r from-red-500 to-pink-500 mx-auto mt-6 rounded-full"
        />
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {categories.map((category, index) => (
          <motion.button
            key={category}
            onClick={() => setFilter(category)}
            className={`
              relative px-6 py-2.5 rounded-full font-medium text-sm transition-all
              ${filter === category
                ? 'text-white'
                : 'text-gray-400 hover:text-white'
              }
            `}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter === category && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 rounded-full"
                transition={{ type: "spring", duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Video Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
            <VideoCardSkeleton key={i} />
          ))
          : filteredVideos.map((video, index) => {
            const isHovered = hoveredId === video.id;

            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                layout
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredId(video.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedVideo(video.videoUrl)}
              >
                {/* Video Card */}
                <motion.div
                  className="relative overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Thumbnail/Video Container */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* Gradient Overlay */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${video.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10`}
                    />

                    {/* Image */}
                    {!isHovered && (
                      <motion.img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover"
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      />
                    )}

                    {/* Video Preview on Hover */}
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0"
                      >
                        <ReactPlayer
                          src={video.videoUrl}
                          playing
                          muted
                          loop
                          width="100%"
                          height="100%"
                          className="absolute inset-0"
                        />
                      </motion.div>
                    )}

                    {/* Play Button Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                      initial={{ backdropFilter: "blur(0px)" }}
                      whileHover={{ backdropFilter: "blur(4px)" }}
                    >
                      <MagneticPlayButton />
                    </motion.div>

                    {/* Category Badge */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="absolute top-4 left-4 z-30"
                    >
                      <div className={`px-3 py-1.5 bg-gradient-to-r ${video.color} rounded-full backdrop-blur-sm`}>
                        <span className="text-xs font-bold text-white uppercase tracking-wider">
                          {video.category}
                        </span>
                      </div>
                    </motion.div>

                    {/* Stats Overlay */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      className="absolute bottom-4 right-4 flex items-center gap-3 z-30"
                    >
                      {/* Duration */}
                      <div className="px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
                        <span className="text-xs font-semibold text-white flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                          </svg>
                          {video.duration}
                        </span>
                      </div>

                      {/* Views */}
                      <div className="px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
                        <span className="text-xs font-semibold text-white flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                          </svg>
                          {video.views}
                        </span>
                      </div>
                    </motion.div>

                    {/* Shine Effect */}
                    <motion.div
                      className="absolute inset-0 z-20 pointer-events-none"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "200%" }}
                      transition={{ duration: 0.8 }}
                      style={{
                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
                      }}
                    />
                  </div>

                  {/* Card Content */}
                  <motion.div className="p-6 bg-gradient-to-b from-neutral-900 to-black">
                    {/* Title */}
                    <motion.h3
                      className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-red-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300"
                    >
                      {video.title}
                    </motion.h3>

                    {/* Description */}
                    <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                      Professional {video.category.toLowerCase()} editing with cinematic color grading and smooth transitions
                    </p>

                    {/* Action Bar */}
                    <div className="flex items-center justify-between">
                      <motion.button
                        className="flex items-center gap-2 text-sm font-semibold text-gray-400 group-hover:text-red-400 transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        Watch Now
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </motion.button>

                      {/* Like Button */}
                      <motion.button
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 transition-all group/like"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <svg
                          className="w-4 h-4 text-gray-400 group-hover/like:text-red-500 transition-colors"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </motion.button>
                    </div>
                  </motion.div>

                  {/* Bottom Glow */}
                  <motion.div
                    className={`absolute -bottom-px left-0 right-0 h-1 bg-gradient-to-r ${video.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                </motion.div>
              </motion.div>
            );
          })}
      </div>

      {/* View More Button */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <motion.button
            className="group relative px-8 py-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-full font-bold text-lg overflow-hidden shadow-2xl shadow-red-500/30"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(239, 68, 68, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-pink-500 to-red-500"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.5 }}
            />
            <span className="relative flex items-center gap-2">
              View Full Portfolio
              <motion.svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </motion.svg>
            </span>
          </motion.button>
        </motion.div>
      )}

      {/* Video Modal */}
      <VideoModal
        isOpen={!!selectedVideo}
        videoUrl={selectedVideo || ""}
        onClose={() => setSelectedVideo(null)}
      />
    </section>
  );
}