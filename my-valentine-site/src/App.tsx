import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import cuteImg from './assets/cute.png';
import loveImg from './assets/love.png';
import ishqMusic from './assets/ishq.mp3';

const FloatingHeart = ({ delay }: { delay: number }) => {
  const startX = Math.random() * 100;
  return (
    <motion.div
      initial={{ y: '100vh', opacity: 0, scale: 0 }}
      animate={{ 
        y: '-10vh', 
        opacity: [0, 1, 1, 0],
        scale: [0.5, 1, 0.8],
      }}
      transition={{ 
        duration: 6, 
        repeat: Infinity, 
        delay, 
        ease: "linear" 
      }}
      className="fixed pointer-events-none z-0"
      style={{ 
        left: `${startX}%`, 
        fontSize: `${Math.random() * 20 + 20}px`,
        color: '#fecdd3'
      }}
    >
      ❤️
    </motion.div>
  );
};

const DroppingHeart = ({ delay, startX }: { delay: number; startX: number }) => {
  const size = Math.random() * 30 + 20;
  const duration = Math.random() * 2 + 3;
  return (
    <motion.div
      initial={{ y: '-10vh', opacity: 1, scale: 0, rotate: 0 }}
      animate={{ 
        y: '110vh', 
        opacity: [1, 1, 0.8, 0],
        scale: [0, 1, 1, 0.8],
        rotate: [0, 180, 360]
      }}
      transition={{ 
        duration, 
        delay, 
        ease: "easeIn",
        repeat: Infinity
      }}
      className="fixed pointer-events-none z-30"
      style={{ 
        left: `${startX}%`, 
        fontSize: `${size}px`,
        color: '#f43f5e'
      }}
    >
      ❤️
    </motion.div>
  );
};

// Animated Text Component
const AnimatedText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8 }}
      className="overflow-hidden"
    >
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-rose-600 mb-4"
        animate={{
          x: [0, 10, -10, 10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {text}
      </motion.h1>
    </motion.div>
  );
};

// Image Zoom Modal Component
const ImageZoomModal = ({ photo, isOpen, onClose }: { photo: { src: string; caption: string } | null; isOpen: boolean; onClose: () => void }) => {
  if (!isOpen || !photo) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="relative max-w-4xl w-full max-h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white text-3xl sm:text-4xl z-50 hover:text-rose-400 transition-colors bg-black/50 rounded-full w-10 h-10 flex items-center justify-center"
          >
            ✕
          </button>
          
          <div className="relative flex-1 overflow-hidden rounded-lg">
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full h-full object-contain max-h-[70vh] sm:max-h-[80vh]"
            />
          </div>
          
          <div className="bg-gradient-to-t from-black/90 to-black/70 p-4 sm:p-6 rounded-b-lg mt-2">
            <p className="text-white text-lg sm:text-xl md:text-2xl font-semibold text-center">
              {photo.caption}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Gallery Page Component - Separate page showing all images individually then collage
const GalleryPage = ({ photos, onBack }: { photos: Array<{ src: string; caption: string }>; onBack: () => void }) => {
  const [showCollage, setShowCollage] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; caption: string } | null>(null);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const handleImageClick = (photo: { src: string; caption: string }) => {
    setSelectedPhoto(photo);
    setIsZoomOpen(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#fff5f7] py-8 sm:py-12 px-2 sm:px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8 sm:mb-12"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-rose-600 mb-2">
          Our Memories Together 💕
        </h1>
        <button
          onClick={onBack}
          className="mt-4 bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-full font-semibold shadow-lg transition-all touch-manipulation"
        >
          ← Back
        </button>
      </motion.div>

      {/* Individual Images Grid */}
      {!showCollage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
            {photos.map((photo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="relative group cursor-pointer"
                onClick={() => handleImageClick(photo)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-auto rounded-lg shadow-xl border-2 border-white hover:border-rose-300 transition-all"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 rounded-b-lg">
                  <p className="text-white text-sm sm:text-base font-semibold">{photo.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Image Zoom Modal for Individual View */}
          <ImageZoomModal 
            photo={selectedPhoto} 
            isOpen={isZoomOpen} 
            onClose={() => setIsZoomOpen(false)} 
          />

          {/* Show Collage Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: photos.length * 0.1 + 0.5 }}
            className="text-center mt-8 sm:mt-12"
          >
            <motion.button
              onClick={() => {
                setShowCollage(true);
                setTimeout(() => {
                  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }, 100);
              }}
              className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-full font-bold shadow-xl text-lg sm:text-xl transition-all touch-manipulation"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Together as Collage 💖
            </motion.button>
          </motion.div>
        </motion.div>
      )}

      {/* Collage Section - Single Page View */}
      {showCollage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="h-screen w-full flex flex-col items-center justify-center px-2 sm:px-4 py-2 sm:py-4 overflow-hidden"
        >
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-rose-600 text-center mb-2 sm:mb-4 flex-shrink-0">
            All Our Memories Together 💕
          </h2>
          
          {/* Collage Grid - Equal sized images that fit on one screen */}
          <div className="w-full max-w-6xl flex-1 overflow-hidden flex items-center justify-center p-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5 sm:gap-2 w-full h-full">
              {photos.map((photo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="relative w-full h-full rounded-lg shadow-lg hover:shadow-2xl transition-all group overflow-hidden bg-white flex flex-col cursor-pointer"
                  style={{ aspectRatio: '1' }}
                  onClick={() => handleImageClick(photo)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="relative flex-1 min-h-0 overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  {/* Always visible caption at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-1.5 sm:p-2">
                    <p className="text-white text-[9px] xs:text-[10px] sm:text-xs md:text-sm font-semibold text-center leading-tight break-words">
                      {photo.caption}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Image Zoom Modal */}
          <ImageZoomModal 
            photo={selectedPhoto} 
            isOpen={isZoomOpen} 
            onClose={() => setIsZoomOpen(false)} 
          />

          {/* Back to Individual View Button */}
          <div className="text-center mt-2 sm:mt-4 flex-shrink-0">
            <motion.button
              onClick={() => {
                setShowCollage(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white hover:bg-gray-100 text-rose-600 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-semibold shadow-lg border-2 border-rose-300 text-xs sm:text-sm md:text-base transition-all touch-manipulation"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ← Back to Individual View
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// Custom captions for each image
const customCaptions = [
  "Together since 2023 💕",
  "Our love always grew more and more ❤️",
  "Celebrating his 3rd valentine with you 💌",
  "Hope to spend more and more with you 🌹",
  "I have fallen in love 💖",
  "I love you so much 💕",
  "You are so precious to me ✨",
  "I'm proud of you mera bubu 💝",
  "Every moment with you is special 🌸",
  "You make my heart skip a beat 💗",
  "Forever yours, always 💞"
];

export default function App() {
  const [noButtonPos, setNoButtonPos] = useState({ top: '65%', left: '50%' });
  const [yesScale, setYesScale] = useState(1);
  const [isAccepted, setIsAccepted] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [hearts, setHearts] = useState<number[]>([]);
  const [droppingHearts, setDroppingHearts] = useState<number[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [photos, setPhotos] = useState<Array<{ src: string; caption: string }>>([]);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Load images on component mount
  useEffect(() => {
    const loadImages = async () => {
      const loadedPhotos: Array<{ src: string; caption: string }> = [];
      
      // Use import.meta.glob to get all image files
      const imageModules = import.meta.glob('./assets/image*.{png,jpg,jpeg}', { eager: true });
      
      // Extract image numbers and sort them
      const imageEntries = Object.entries(imageModules)
        .map(([path, module]: [string, any]) => {
          const match = path.match(/image(\d+)\./);
          if (match) {
            return {
              number: parseInt(match[1]),
              src: module.default || module,
              path
            };
          }
          return null;
        })
        .filter((item): item is { number: number; src: string; path: string } => item !== null)
        .sort((a, b) => a.number - b.number);
      
      // Add images to photos array with custom captions
      imageEntries.forEach((item, index) => {
        loadedPhotos.push({
          src: item.src,
          caption: customCaptions[index] || customCaptions[index % customCaptions.length] || `Memory ${item.number} 💕`
        });
      });
      
      // Fallback if no images found
      if (loadedPhotos.length === 0) {
        loadedPhotos.push(
          { src: cuteImg, caption: customCaptions[0] },
          { src: loveImg, caption: customCaptions[1] }
        );
      }
      
      setPhotos(loadedPhotos);
    };
    
    loadImages();
  }, []);

  useEffect(() => {
    setHearts(Array.from({ length: 30 }, (_, i) => i));
  }, []);

  useEffect(() => {
    if (isAccepted) {
      // Generate lots of dropping hearts when accepted - increased to 100
      setDroppingHearts(Array.from({ length: 100 }, (_, i) => i));
    }
  }, [isAccepted]);

  // Initialize audio settings
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5; // Set volume to 50%
      audioRef.current.loop = true;
    }
  }, []);

  // Don't auto-play music - user must click play button manually

  // Handle mute/unmute
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Function to play/pause audio manually
  const toggleAudio = async () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.log('Audio play failed:', error);
        }
      }
    }
  };

  const moveButton = () => {
    setIsMoving(true);
    const randomTop = Math.floor(Math.random() * 60 + 20) + '%';
    const randomLeft = Math.floor(Math.random() * 60 + 20) + '%';
    setNoButtonPos({ top: randomTop, left: randomLeft });
    setYesScale(prev => Math.min(prev + 0.3, 1.5)); 
  };

  const handleYes = () => {
    const serviceId = 'service_eaxzix6'; 
    const templateId = 'template_n0xjimj'; 
    const publicKey = 'EYap4IfsXdL0WjBs6'; // Replace with key from EmailJS Account tab

    const templateParams = {
      to_name: "Abhi",
      from_name: "Saumya",
      to_email: "abhi957212@gmail.com"
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .finally(() => setIsAccepted(true));
  };

  return (
    <div className={`w-full bg-[#fff5f7] ${showGallery ? 'min-h-screen' : 'h-screen flex flex-col items-center justify-center'} relative ${showGallery ? 'overflow-auto' : 'overflow-hidden'} font-serif`}>
      {/* Background Music */}
      <audio ref={audioRef} src={ishqMusic} preload="auto" />
      
      {/* Volume Toggle Button - Only on Success Page (Top Right Corner) */}
      {isAccepted && !showGallery && (
        <motion.button
          onClick={() => setIsMuted(!isMuted)}
          className="fixed top-4 right-4 z-50 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {isMuted ? (
            <span className="text-2xl">🔇</span>
          ) : (
            <span className="text-2xl">🔊</span>
          )}
        </motion.button>
      )}

      {/* Play/Pause Button - Only on Success Page */}
      {isAccepted && !showGallery && (
        <motion.button
          onClick={toggleAudio}
          className="fixed top-4 left-4 z-50 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {isPlaying ? (
            <span className="text-2xl">⏸️</span>
          ) : (
            <span className="text-2xl">▶️</span>
          )}
        </motion.button>
      )}

      {/* Floating Hearts Background Animation */}
      {!isAccepted && !showGallery && hearts.map((i) => (
        <FloatingHeart key={i} delay={i * 0.3} />
      ))}

      {/* Dropping Hearts Animation when Yes is clicked */}
      {isAccepted && !showGallery && droppingHearts.map((i) => (
        <DroppingHeart 
          key={i} 
          delay={i * 0.1} 
          startX={Math.random() * 100}
        />
      ))}

      {/* Nature/Floral Emojis in Corners */}
      {!showGallery && (
        <>
          <div className="fixed top-16 left-4 text-4xl pointer-events-none opacity-30 z-10">🌿</div>
          <div className="fixed top-16 right-4 text-4xl pointer-events-none opacity-30 z-10">🌸</div>
          <div className="fixed bottom-4 left-4 text-4xl pointer-events-none opacity-30 z-10">🍃</div>
          <div className="fixed bottom-4 right-4 text-4xl pointer-events-none opacity-30 z-10">🌺</div>
        </>
      )}

      {showGallery ? (
        <GalleryPage photos={photos} onBack={() => setShowGallery(false)} />
      ) : (
        <AnimatePresence mode="wait">
          {isAccepted ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center z-40 text-center px-4 max-w-4xl"
            >
            {/* Animated Text: I love you mere bubu so much */}
            <AnimatedText text="I love you mere bubu so much ❤️" delay={0.2} />
            
            {/* Check your mail baby */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-2xl md:text-3xl text-rose-500 mb-6 font-semibold"
            >
              Check your mail baby 💌
            </motion.p>

            {/* Love.png image - smaller */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, duration: 0.5 }}
            >
              <motion.img 
                src={loveImg} 
                alt="Love"
                className="w-48 h-auto rounded-lg shadow-2xl border-4 border-rose-300"
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
            
            {/* Gallery Button below image */}
            <motion.button
              onClick={() => setShowGallery(true)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.8 }}
              className="mt-4 bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all flex items-center gap-2 text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              📸 Click here too baby 💕
            </motion.button>
          </motion.div>
        ) : (
          <motion.div 
            key="question"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center z-20 px-4 w-full max-w-2xl"
          >
            {/* Animated cute.png image */}
            <motion.div 
              className="mb-8 relative"
              initial={{ opacity: 0, y: -20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.img 
                src={cuteImg} 
                alt="Cute Valentine"
                className="w-64 h-auto rounded-lg shadow-2xl border-4 border-white"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{ 
                  y: { 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  rotate: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              />
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold text-rose-600 mb-12 text-center leading-tight">
              Will you be my <br/> <span className="text-rose-400 italic">Valentine?</span>
            </h1>

            <div className="flex gap-8 items-center relative w-full justify-center flex-wrap">
              <motion.button
                animate={{ scale: yesScale }}
                whileHover={{ scale: yesScale * 1.15 }}
                whileTap={{ scale: yesScale * 0.95 }}
                onClick={handleYes}
                className="bg-rose-500 hover:bg-rose-600 text-white px-12 py-5 text-xl rounded-full font-bold shadow-xl z-30 whitespace-nowrap transition-colors"
              >
                Yes! ❤️
              </motion.button>

              <motion.button
                onMouseEnter={moveButton}
                onClick={moveButton}
                animate={{ 
                  top: isMoving ? noButtonPos.top : 'auto', 
                  left: isMoving ? noButtonPos.left : 'auto',
                  position: isMoving ? 'fixed' : 'relative',
                  x: isMoving ? [0, -20, 20, -20, 0] : 0
                }}
                transition={{ 
                  x: { duration: 0.3 },
                  top: { duration: 0.3 },
                  left: { duration: 0.3 }
                }}
                className="bg-white text-gray-500 hover:text-gray-600 px-10 py-5 text-xl rounded-full font-semibold border-2 border-gray-200 shadow-md whitespace-nowrap z-30 relative"
                style={{ position: isMoving ? 'fixed' : 'relative' }}
              >
                No
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      )}
    </div>
  );
}