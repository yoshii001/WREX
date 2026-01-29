import { motion, useInView } from 'framer-motion';
import { Zap, Target, TrendingUp, Users, BarChart3, Megaphone } from 'lucide-react';
import { useRef } from 'react';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    {
      icon: Megaphone,
      title: 'Social Media Management',
      description: 'Strategic content creation and community engagement that converts followers into customers.',
    },
    {
      icon: Target,
      title: 'Paid Advertising',
      description: 'Data-driven campaigns across all platforms with ROI that speaks louder than words.',
    },
    {
      icon: TrendingUp,
      title: 'Growth Strategy',
      description: 'Custom roadmaps designed to skyrocket your brand presence and market dominance.',
    },
    {
      icon: Users,
      title: 'Influencer Marketing',
      description: 'Connect with the right voices to amplify your message and reach your ideal audience.',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Real-time insights and comprehensive reports that guide every strategic decision.',
    },
    {
      icon: Zap,
      title: 'Content Production',
      description: 'Studio-quality visuals and copy that stop the scroll and spark engagement.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  return (
    <section id="services" className="py-32 bg-luxury-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #E07523 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
            WHAT WE <span className="text-brand-orange">DO</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Full-spectrum digital marketing solutions that drive real results
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-luxury-black border border-white/10 rounded-2xl p-8 hover:border-brand-orange transition-all duration-500 overflow-hidden"
            >
              

              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-[0.15] transition-opacity duration-700"
                style={{
                  
                  backgroundPosition: 'center',
                }}
              />

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-brand-orange/5 blur-xl" />
              </div>

              <div className="relative z-10">
                <div className="mb-6 inline-block p-4 bg-brand-orange/10 rounded-xl group-hover:bg-brand-orange/20 transition-all duration-300">
                  <service.icon className="text-brand-orange" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-orange transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-y-16 translate-x-16" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
