// components/Skills.js
import { motion } from 'framer-motion';
import { Code, Database, Cloud, Smartphone } from 'lucide-react';

const skills = [
  { icon: <Code />, name: 'Frontend' },
  { icon: <Database />, name: 'Backend' },
  { icon: <Cloud />, name: 'DevOps' },
  { icon: <Smartphone />, name: 'Mobile' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-blue-600 mb-4">{skill.icon}</div>
              <h3 className="text-xl font-semibold">{skill.name}</h3>
              <p className="text-gray-600 mt-2">
                {/* Add skill descriptions */}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}