import Hero from '@/components/Hero';
import SpotlightCard from '@/components/SpotlightCard';
import { ShieldCheck, Rocket, Award, UserCheck } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen text-white overflow-x-hidden relative">
      <div className="relative z-10">
        <Hero />
      
        {/* Why Choose Us Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">Why Choose Atherion?</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">We combine technical expertise with creative vision to deliver results that matter.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
               <SpotlightCard className="p-8 rounded-2xl">
                  <Rocket className="w-12 h-12 text-blue-400 mb-6" />
                  <h3 className="text-xl font-bold mb-3">Speed & Performance</h3>
                  <p className="text-gray-400">Optimized for lightning-fast load times and seamless interactions.</p>
               </SpotlightCard>
               <SpotlightCard className="p-8 rounded-2xl">
                  <ShieldCheck className="w-12 h-12 text-purple-400 mb-6" />
                  <h3 className="text-xl font-bold mb-3">Robust Security</h3>
                  <p className="text-gray-400">Enterprise-grade protection for your data and your users.</p>
               </SpotlightCard>
               <SpotlightCard className="p-8 rounded-2xl">
                  <Award className="w-12 h-12 text-green-400 mb-6" />
                  <h3 className="text-xl font-bold mb-3">Award-Winning Design</h3>
                  <p className="text-gray-400">Aesthetics that capture attention and drive engagement.</p>
               </SpotlightCard>
            </div>
          </div>
        </section>

        {/* Our Process Section */}
        <section className="py-24 relative overflow-hidden">
           <div className="container mx-auto px-6 relative z-10">
              <h2 className="text-4xl font-bold mb-16 text-center">Our Process</h2>
              
              <div className="grid md:grid-cols-4 gap-8">
                 <div className="text-center group">
                    <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 transition-colors">
                       <span className="text-2xl font-bold text-blue-400 group-hover:text-white">1</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Discovery</h3>
                    <p className="text-gray-400 text-sm">Understanding your goals.</p>
                 </div>
                 <div className="text-center group">
                    <div className="w-20 h-20 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-600 transition-colors">
                       <span className="text-2xl font-bold text-purple-400 group-hover:text-white">2</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Strategy</h3>
                    <p className="text-gray-400 text-sm">Planning the roadmap.</p>
                 </div>
                 <div className="text-center group">
                    <div className="w-20 h-20 bg-pink-600/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-pink-600 transition-colors">
                       <span className="text-2xl font-bold text-pink-400 group-hover:text-white">3</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Development</h3>
                    <p className="text-gray-400 text-sm">Building the solution.</p>
                 </div>
                 <div className="text-center group">
                    <div className="w-20 h-20 bg-green-600/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 transition-colors">
                       <span className="text-2xl font-bold text-green-400 group-hover:text-white">4</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Launch</h3>
                    <p className="text-gray-400 text-sm">Deploying to the world.</p>
                 </div>
              </div>
           </div>
           {/* Decorative line */}
           <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent -translate-y-8" />
        </section>

        {/* Testimonials Section */}
        <section className="py-24">
           <div className="container mx-auto px-6">
              <h2 className="text-4xl font-bold mb-16 text-center">What Clients Say</h2>
              <div className="max-w-2xl mx-auto">
                 <SpotlightCard className="p-8 rounded-2xl relative group">
                    <div className="absolute -top-6 -left-6 text-6xl text-blue-500/20 font-serif">"</div>
                    <div className="flex text-yellow-500 mb-4">
                       {'★★★★★'}
                    </div>
                    <p className="text-gray-300 mb-6 italic text-lg leading-relaxed">
                       "Atherion transformed our online presence. Their attention to detail and technical expertise is unmatched."
                    </p>
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                          K
                       </div>
                       <div>
                          <h4 className="font-bold text-white">Karthick</h4>
                          <p className="text-sm text-blue-400">Vijaylakshmi Silks</p>
                       </div>
                    </div>
                 </SpotlightCard>
              </div>
           </div>
        </section>

      </div>
    </main>
  );
}
