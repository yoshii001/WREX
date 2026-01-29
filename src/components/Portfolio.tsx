import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';

const Portfolio = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const projects = [
    {
      image: 'https://i.ibb.co/GfDtZBZ9/Fence-Banner-Mockup-3.png',
      title: 'Brand Identity',
      category: 'Outdoor Advertising',
      delay: 0,
    },
    {
      image: 'https://i.ibb.co/5XxSC9Yb/Free-Round-Business-Card-Mockup-2.png',
      title: 'Corporate Branding',
      category: 'Print Design',
      delay: 0.2,
    },
    {
      image: 'https://i.ibb.co/mVNtPB17/Signboard-Mockup-1.png',
      title: 'Storefront Design',
      category: 'Environmental Graphics',
      delay: 0.4,
    },
  ];

  return (
    <section
      id="portfolio"
      ref={containerRef}
      className="py-32 bg-gradient-to-b from-luxury-black via-luxury-black to-neutral-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="portfolio-grid"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 100 0 L 0 0 0 100"
                fill="none"
                stroke="#E07523"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#portfolio-grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
            THE <span className="text-brand-orange">WREX</span> SHOWCASE
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Work that doesn't just look good—it performs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const y = useTransform(
              scrollYProgress,
              [0, 1],
              [0, -50 * (index % 2 === 0 ? 1 : -1)]
            );

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: project.delay }}
                style={{ y }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <div className="aspect-[4/5] bg-neutral-900 relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-orange transition-all duration-500" />

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    <div className="bg-brand-orange/90 backdrop-blur-sm p-4 rounded-full">
                      <ExternalLink className="text-white" size={24} />
                    </div>
                  </motion.div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-brand-orange text-sm font-semibold mb-2 tracking-wider">
                      {project.category}
                    </p>
                    <h3 className="text-white text-2xl font-bold">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
