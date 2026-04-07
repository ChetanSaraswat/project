import { Mail, Phone, MapPin, Github, Linkedin, Code, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;

  const handleDownloadResume = () => {
    window.open('/chetan-saraswat-resume.pdf', '_blank');
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Get In Touch
        </h2>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-12">
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
              I'm currently open to new opportunities and collaborations. Feel free to reach out!
            </p>
            <button
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-600 rounded-lg hover:shadow-lg transition-all duration-300 group"
            >
              <div className="p-3 bg-blue-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                <p className="text-gray-900 dark:text-white font-semibold">{personal.email}</p>
              </div>
            </a>

            <a
              href={`tel:${personal.phone}`}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-600 rounded-lg hover:shadow-lg transition-all duration-300 group"
            >
              <div className="p-3 bg-green-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                <p className="text-gray-900 dark:text-white font-semibold">{personal.phone}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-lg">
              <div className="p-3 bg-purple-600 rounded-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                <p className="text-gray-900 dark:text-white font-semibold">{personal.location}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white text-center mb-6">
              Connect With Me
            </h3>
            <div className="flex justify-center gap-4">
              <a
                href={personal.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-gray-800 hover:bg-gray-900 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
              </a>
              <a
                href={personal.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
              </a>
              <a
                href={personal.socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-orange-600 hover:bg-orange-700 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
                aria-label="LeetCode"
              >
                <Code className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-12 text-center text-gray-600 dark:text-gray-400">
          <p className="mb-2">
            Built with React, TypeScript, and Tailwind CSS
          </p>
          <p>
            &copy; {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
}
