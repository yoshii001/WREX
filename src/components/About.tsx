import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Rocket, Shield, Sparkles } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { icon: Rocket, value: '500+', label: 'Campaigns Launched' },
    { icon: Award, value: '98%', label: 'Client Satisfaction' },
    { icon: Sparkles, value: '50M+', label: 'Impressions Generated' },
    { icon: Shield, value: '5+', label: 'Years of Excellence' },
  ];

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section id="about" ref={ref} className="py-32 bg-luxury-black relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-orange/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-tight">
              THE <span className="text-brand-orange">X</span> FACTOR
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <motion.p variants={textVariants} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
                In a world saturated with noise, we don't blend in—
                <span className="text-white font-semibold"> we stand out</span>.
                WREX is where creativity meets strategy, where data drives
                decisions, and where your brand transforms into a movement.
              </motion.p>
              <motion.p
                variants={textVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                transition={{ delay: 0.2 }}
              >
                We're not just another agency.{' '}
                <span className="text-brand-orange font-semibold">
                  We're your growth partners
                </span>
                , obsessed with turning your vision into viral reality. Every
                campaign is engineered for impact, every post optimized for
                performance, every strategy built to dominate.
              </motion.p>
              <motion.p
                variants={textVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                transition={{ delay: 0.4 }}
              >
                This is the <span className="text-brand-orange font-bold">X Factor</span>—the
                differentiator that turns good brands into{' '}
                <span className="text-white font-semibold">
                  industry leaders
                </span>
                .
              </motion.p>
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 bg-brand-orange text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-brand-orange/90 transition-all duration-300 shadow-2xl shadow-brand-orange/30"
            >
              Discover Our Process
            </motion.button>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={textVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-neutral-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-brand-orange transition-all duration-500 group"
              >
                <div className="mb-4 inline-block p-3 bg-brand-orange/10 rounded-xl group-hover:bg-brand-orange/20 transition-all duration-300">
                  <stat.icon className="text-brand-orange" size={28} />
                </div>
                <div className="text-4xl font-black text-white mb-2 group-hover:text-brand-orange transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-30" />
    </section>
  );
};

export default About;
