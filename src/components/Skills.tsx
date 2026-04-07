import { useState } from 'react';
import { Code2, Database, Wrench, Lightbulb } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

type SkillCategory = 'languages' | 'frameworks' | 'databases' | 'tools';

export default function Skills() {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('languages');

  const categories = [
    { id: 'languages' as SkillCategory, label: 'Languages', icon: Code2, skills: skills.languages },
    { id: 'frameworks' as SkillCategory, label: 'Frameworks & Libraries', icon: Wrench, skills: skills.frameworks },
    { id: 'databases' as SkillCategory, label: 'Databases & Messaging', icon: Database, skills: skills.databases },
    { id: 'tools' as SkillCategory, label: 'Tools & DevOps', icon: Lightbulb, skills: skills.tools },
  ];

  const activeSkills = categories.find(cat => cat.id === activeCategory)?.skills || [];

  return (
    <section id="skills" className="py-20 px-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Technical Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveCategory(id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeCategory === id
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700'
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {activeSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{skill.name}</h3>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 h-full rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Core Concepts</h3>
          <div className="flex flex-wrap gap-3">
            {skills.concepts.map((concept, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-600 text-gray-800 dark:text-gray-200 rounded-full font-medium hover:shadow-md transition-shadow duration-300"
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
