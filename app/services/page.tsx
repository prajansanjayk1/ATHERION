'use client';

import { motion } from 'framer-motion';
import { Globe, Cpu, BarChart3, ShieldCheck, Zap, Cloud } from 'lucide-react';
import SpotlightCard from '@/components/SpotlightCard';

const services = [
  {
    icon: <Globe size={40} className="text-blue-400" />,
    title: 'High-Performance Websites',
    description: 'Custom-built, ultra-fast websites designed to convert visitors into customers. We use the latest frameworks to ensure your site is ahead of the curve.',
  },
  {
    icon: <Cpu size={40} className="text-purple-400" />,
    title: 'Workflow Automation',
    description: 'Streamline your business operations with intelligent automation tools. Reduce manual tasks and increase efficiency with custom scripts and bots.',
  },
  {
    icon: <BarChart3 size={40} className="text-green-400" />,
    title: 'Growth Optimization',
    description: 'Data-driven strategies to scale your digital presence and revenue. We analyze user behavior to optimize funnels and improve ROI.',
  },
  {
    icon: <ShieldCheck size={40} className="text-red-400" />,
    title: 'Cybersecurity Solutions',
    description: 'Protect your digital assets with our advanced security protocols. We conduct audits and implement robust defenses against threats.',
  },
  {
    icon: <Zap size={40} className="text-yellow-400" />,
    title: 'App Development',
    description: 'Native and cross-platform mobile applications that offer seamless user experiences. From concept to launch, we handle it all.',
  },
  {
    icon: <Cloud size={40} className="text-cyan-400" />,
    title: 'Cloud Infrastructure',
    description: 'Scalable cloud solutions to support your growing business. We help you migrate, manage, and optimize your cloud resources.',
  },
];

const ServicesPage = () => {
  return (
    <main className="min-h-screen text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Our Services
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive digital solutions tailored to elevate your business in the modern age.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="cursor-pointer group h-full"
            >
              <SpotlightCard className="p-8 rounded-2xl h-full">
                <div className="mb-6 p-4 bg-white/5 rounded-xl inline-block group-hover:bg-white/10 transition-colors">
                   {service.icon}
                </div>
                <h2 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-3xl p-12 text-center border border-white/10">
            <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Business?</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Let's discuss how our services can be customized to meet your specific goals.</p>
            <a href="/contact" className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform inline-block">
                Get a Quote
            </a>
        </div>
      </div>
    </main>
  );
};

export default ServicesPage;
