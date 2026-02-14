'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { firstName, lastName, email, message } = formData;
    const text = `Name: ${firstName} ${lastName}%0AEmail: ${email}%0AMessage: ${message}`;
    const whatsappUrl = `https://wa.me/917603933715?text=${text}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="bg-black min-h-screen text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-orange-400">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-pink-500/50 transition-colors">
                <div className="flex items-center gap-6">
                    <div className="p-4 bg-pink-500/20 rounded-full text-pink-400">
                        <Mail size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-1">Email</h3>
                        <p className="text-gray-400">technologiesatherion@gmail.com</p>
                    </div>
                </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-orange-500/50 transition-colors">
                <div className="flex items-center gap-6">
                    <div className="p-4 bg-orange-500/20 rounded-full text-orange-400">
                        <Phone size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-1">Phone & WhatsApp</h3>
                        <p className="text-gray-400">+91 7603933715</p>
                    </div>
                </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-purple-500/50 transition-colors">
                <div className="flex items-center gap-6">
                    <div className="p-4 bg-purple-500/20 rounded-full text-purple-400">
                        <MapPin size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-1">Office</h3>
                        <p className="text-gray-400">NO.3 NARAMADHA STREET EXTN RK NAGAR NEMILICHERY CHROMPET CHENNAI 600044</p>
                    </div>
                </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                  <input name="firstName" onChange={handleChange} required type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 transition-colors" placeholder="Jane" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                  <input name="lastName" onChange={handleChange} required type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 transition-colors" placeholder="Smith" />
                </div>
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                  <input name="email" onChange={handleChange} required type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 transition-colors" placeholder="jane@example.com" />
              </div>
               <div>
                 <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                  <textarea name="message" onChange={handleChange} required rows={5} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 transition-colors" placeholder="How can we help you?" />
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-pink-600 to-orange-600 hover:from-pink-700 hover:to-orange-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2">
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;
