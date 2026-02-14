'use client';

import { motion } from 'framer-motion';
import { Users, Target, Lightbulb } from 'lucide-react';

const AboutPage = () => {
  return (
    <main className="bg-black min-h-screen text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        {/* Intro Section */}
        <div className="text-center mb-20">
             <motion.h1 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600"
            >
                About Atherion
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-400 max-w-3xl mx-auto"
            >
                We are a team of visionaries, engineers, and strategists dedicated to redefining what's possible in the digital realm.
            </motion.p>
        </div>

        {/* Values Section */}
        <h2 className="text-3xl font-bold mb-12 text-center">Our Core Values</h2>
        <div className="grid md:grid-cols-3 gap-8 mb-24">
            <motion.div 
                whileHover={{ y: -10 }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl text-center"
            >
                <div className="bg-green-500/20 p-4 rounded-full w-fit mx-auto mb-6 text-green-400">
                    <Users size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4">User-Centric</h3>
                <p className="text-gray-400">Everything we build starts with the user. We create intuitive experiences that delight and engage.</p>
            </motion.div>

            <motion.div 
                 whileHover={{ y: -10 }}
                 className="bg-white/5 border border-white/10 p-8 rounded-2xl text-center"
            >
                 <div className="bg-blue-500/20 p-4 rounded-full w-fit mx-auto mb-6 text-blue-400">
                    <Target size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Result-Driven</h3>
                <p className="text-gray-400">We focus on measurable outcomes. Your success is our primary metric for performance.</p>
            </motion.div>

             <motion.div 
                 whileHover={{ y: -10 }}
                 className="bg-white/5 border border-white/10 p-8 rounded-2xl text-center"
            >
                 <div className="bg-purple-500/20 p-4 rounded-full w-fit mx-auto mb-6 text-purple-400">
                    <Lightbulb size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Innovative</h3>
                <p className="text-gray-400">We stay ahead of the curve, constantly exploring new technologies to give you a competitive edge.</p>
            </motion.div>
        </div>

        {/* Story Section */}
        <div className="bg-white/5 rounded-3xl p-8 md:p-16 border border-white/10 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                    <p>
                        Founded in 2024, Atherion started with a simple mission: to bridge the gap between complex technology and meaningful business results.
                    </p>
                    <p>
                        We noticed that too many agencies focused on flash over substance, or code over user experience. We set out to create a balanced approach where aesthetics meets function.
                    </p>
                    <p>
                        Today, we work with clients worldwide, helping them navigate the digital landscape with confidence and clarity.
                    </p>
                </div>
            </div>
            <div className="flex-1 relative">
                {/* Abstract Visual Placeholder */}
                <div className="w-full aspect-square bg-gradient-to-tr from-green-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-white/10">
                     <span className="text-white/20 text-6xl font-bold">Atherion</span>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
};

export default AboutPage;
