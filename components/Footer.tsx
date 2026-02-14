import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-12 border-t border-white/10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <Link href="/" className="text-2xl font-bold text-white mb-2 inline-block">Atherion</Link>
          <p className="text-sm">© {new Date().getFullYear()} Atherion Technologies. All rights reserved.</p>
        </div>
        
        <div className="flex gap-8 text-sm items-center">
          <Link href="/services" className="hover:text-white transition-colors">Services</Link>
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          <span className="text-gray-500">|</span>
          <a href="mailto:technologiesatherion@gmail.com" className="hover:text-purple-400 transition-colors">Email Us</a>
          <a href="https://wa.me/917603933715" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">WhatsApp</a>
          <a href="tel:+917603933715" className="hover:text-blue-400 transition-colors">+91 7603933715</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
