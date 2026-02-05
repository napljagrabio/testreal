'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (href: string) => {
    const isActive = pathname === href;
    return [
      'relative transition',
      'dark:text-slate-200 dark:hover:text-indigo-300',
      isActive
        ? 'text-indigo-600 dark:text-indigo-300 font-semibold after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-indigo-500 after:rounded-full'
        : 'text-gray-700 hover:text-indigo-600'
    ].join(' ');
  };

  const contactClass = [
    'bg-gradient-to-r from-indigo-600 to-sky-500 text-white px-6 py-2 rounded-lg hover:from-indigo-700 hover:to-sky-600 transition shadow-sm shadow-indigo-200 dark:shadow-indigo-900/40',
    pathname === '/contact' ? 'ring-2 ring-indigo-400/70' : ''
  ].join(' ');

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex items-center rounded-full bg-slate-900 px-2.5 py-1 ring-1 ring-slate-900/10 shadow-sm shadow-indigo-500/20 dark:bg-transparent dark:ring-0 dark:shadow-none">
              <img
                src="/img/Logo.png"
                alt="reaLJay logo"
                className="h-7 sm:h-8 md:h-9 w-auto max-w-[180px] object-contain"
              />
            </span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className={linkClass('/')}>
                Home
              </Link>
              <Link href="/projects" className={linkClass('/projects')}>
                Projects
              </Link>
              <Link href="/systems" className={linkClass('/systems')}>
                Systems
              </Link>
              <Link href="/about" className={linkClass('/about')}>
                About
              </Link>
              <Link 
                href="/contact" 
                className={contactClass}
              >
                Contact
              </Link>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
