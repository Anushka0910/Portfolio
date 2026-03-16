// components/Navbar.js
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed w-full bg-white/80 backdrop-blur-sm z-50 shadow-sm"
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-gray-800">
          YourName
        </Link>
        
        <div className="hidden md:flex space-x-8">
          <Link href="#about" className="hover:text-blue-600 transition-colors">
            About
          </Link>
          <Link href="#skills" className="hover:text-blue-600 transition-colors">
            Skills
          </Link>
          <Link href="#projects" className="hover:text-blue-600 transition-colors">
            Projects
          </Link>
          <Link href="#contact" className="hover:text-blue-600 transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}   