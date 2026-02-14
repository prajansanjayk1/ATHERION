'use client';

import { motion } from 'framer-motion';
import { Globe, Cpu, BarChart3, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: <Globe size={40} className="text-blue-400" />,
    title: 'High-Performance Websites',
    description:
      'Custom-built, ultra-fast websites designed to convert visitors into customers.',
  },
  {
    icon: <Cpu size={40} className="text-purple-400" />,
    title: 'Workflow Automation',
    description:
      'Streamline your business operations with intelligent automation tools.',
  },
  {
    icon: <BarChart3 size={40} className="text-green-400" />,
    title: 'Growth Optimization',
    description:
      'Data-driven strategies to scale your digital presence and revenue.',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-black text-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Expertise</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We deliver tailored solutions that bridge the gap between technology and business goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group cursor-pointer"
            >
              <div className="mb-6 p-4 bg-white/5 rounded-xl inline-block">
                 {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center text-sm font-semibold text-blue-400 group-hover:translate-x-2 transition-transform">
                Learn more <ArrowRight size={16} className="ml-2" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
