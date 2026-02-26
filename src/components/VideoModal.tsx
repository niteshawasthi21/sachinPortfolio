import ReactPlayer from "react-player";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    videoUrl: string;
};

export default function VideoModal({ isOpen, onClose, videoUrl }: Props) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 bg-black/90 z-[999] flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    {/* Modal content */}
                    <motion.div
                        className="relative w-full max-w-4xl aspect-video"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute -top-12 right-0 text-white text-2xl hover:text-red-500"
                        >
                            ✕
                        </button>

                        <ReactPlayer
                            src={videoUrl}
                            controls
                            playing
                            playsInline
                            width="100%"
                            height="100%"
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}