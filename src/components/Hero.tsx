import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const title = ['NEXT', 'LEVEL', 'DIGITAL', 'GROWTH.'];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(https://i.ibb.co/chVXhxv4/WREX-LOGO-08.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.1,
        }}
      />
      <div className="absolute inset-0 bg-luxury-black/85" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <div className="overflow-hidden">
            <motion.div className="flex flex-wrap justify-center gap-4 lg:gap-6">
              {title.map((word, index) => (
                <motion.h1
                  key={index}
                  variants={wordVariants}
                  className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-none"
                  style={{
                    textShadow: '0 0 80px rgba(224, 117, 35, 0.3)',
                  }}
                >
                  {word === 'GROWTH.' ? (
                    <>
                      <span className="text-white">GROWTH</span>
                      <span className="text-brand-orange">.</span>
                    </>
                  ) : word === 'DIGITAL' ? (
                    <span className="text-brand-orange">{word}</span>
                  ) : (
                    word
                  )}
                </motion.h1>
              ))}
            </motion.div>
          </div>

          <motion.p
            variants={wordVariants}
            className="text-gray-400 text-lg md:text-2xl font-light tracking-wide max-w-3xl mx-auto"
          >
            We don't just post.{' '}
            <span className="text-brand-orange font-medium">
              We build empires.
            </span>
          </motion.p>

          <motion.div
            variants={wordVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(224, 117, 35, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-orange text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-brand-orange/90 transition-all duration-300 shadow-2xl shadow-brand-orange/30"
            >
              Let's Grow Together
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:border-brand-orange hover:text-brand-orange transition-all duration-300"
            >
              View Our Work
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="text-brand-orange" size={32} />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-luxury-black pointer-events-none" />
    </section>
  );
};

export default Hero;
