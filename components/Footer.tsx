import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white mt-20 dark:border-slate-800 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4">
              <span className="inline-flex items-center rounded-full bg-slate-900 px-2.5 py-1 ring-1 ring-slate-900/10 shadow-sm shadow-indigo-500/20 dark:bg-transparent dark:ring-0 dark:shadow-none">
                <img
                  src="/img/Logo.png"
                  alt="reaLJay logo"
                  className="h-8 sm:h-9 w-auto max-w-[200px] object-contain"
                />
              </span>
            </div>
            <p className="text-gray-600 dark:text-slate-300">
              Building logical systems and efficient solutions.
              Full-stack development with a focus on scalability and clean architecture.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-slate-900 dark:text-white">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/projects" className="block text-gray-600 hover:text-indigo-600 transition dark:text-slate-300 dark:hover:text-indigo-300">
                Projects
              </Link>
              <Link href="/systems" className="block text-gray-600 hover:text-indigo-600 transition dark:text-slate-300 dark:hover:text-indigo-300">
                Systems Thinking
              </Link>
              <Link href="/about" className="block text-gray-600 hover:text-indigo-600 transition dark:text-slate-300 dark:hover:text-indigo-300">
                About Me
              </Link>
              <Link href="/contact" className="block text-gray-600 hover:text-indigo-600 transition dark:text-slate-300 dark:hover:text-indigo-300">
                Get in Touch
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-slate-900 dark:text-white">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/loyloy111"
                target="_blank"
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 hover:text-indigo-600 transition dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 dark:hover:text-indigo-300"
                rel="noreferrer"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/louie-jie-agrabio-970a2810b/"
                target="_blank"
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 hover:text-indigo-600 transition dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 dark:hover:text-indigo-300"
                rel="noreferrer"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com/yourusername"
                target="_blank"
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 hover:text-indigo-600 transition dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 dark:hover:text-indigo-300"
                rel="noreferrer"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="mailto:support@realjay.com"
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 hover:text-indigo-600 transition dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 dark:hover:text-indigo-300"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-6 text-gray-600 text-sm dark:text-slate-300">
              Currently available for freelance projects and consulting.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-500 text-sm dark:border-slate-800 dark:text-slate-400">
          <p>© {currentYear} reaLjay. All rights reserved.</p>
          <p className="mt-2">Built with Next.js, TypeScript, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}

