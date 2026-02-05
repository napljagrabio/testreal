import Link from 'next/link';
import { ArrowRight, Code2, Cpu, Zap, CheckCircle, Sparkles } from 'lucide-react';
import { projects } from '@/lib/projects';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  const featuredProjects = projects.filter(p => p.featured);
  
  const services = [
    {
      icon: <Code2 className="h-8 w-8" />,
      title: "Full-Stack Development",
      description: "End-to-end web applications with modern frameworks and scalable architecture."
    },
    {
      icon: <Cpu className="h-8 w-8" />,
      title: "System Architecture",
      description: "Designing robust backend systems, APIs, and microservices that scale."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Performance Optimization",
      description: "Making applications faster, more efficient, and cost-effective to run."
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 max-w-7xl mx-auto">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.12),transparent_55%)] dark:bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.22),transparent_55%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(14,116,144,0.12),transparent_55%)] dark:bg-[radial-gradient(circle_at_30%_80%,rgba(14,116,144,0.18),transparent_55%)]"></div>
        </div>
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-8 border border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-200 dark:border-indigo-500/30">
            <CheckCircle className="h-4 w-4" />
            Currently available for new projects
          </div>
          
          <div className="relative mx-auto mb-10 w-full max-w-3xl">
            <div className="relative h-[340px] sm:h-[420px] md:h-[520px] rounded-[32px] overflow-hidden border border-slate-200 bg-white shadow-2xl shadow-indigo-500/20 dark:border-indigo-500/30 dark:bg-slate-900 dark:shadow-indigo-500/30">
              <img
                src="/img/realLjay.png"
                alt="Ljay avatar"
                className="h-full w-full object-contain bg-slate-950/40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-1/2 w-[92%] -translate-x-1/2 text-white drop-shadow-[0_8px_20px_rgba(0,0,0,0.7)]">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                  Ljay - <span className="text-indigo-300">Web & Software Developer</span>
                </h1>
                <p className="mt-4 text-base sm:text-lg md:text-xl text-slate-100">
                  Web & Software Developer building modern <span className="font-semibold text-white">web apps</span>,{' '}
                  <span className="font-semibold text-white">desktop tools</span>, automation, and <span className="font-semibold text-white">backend services</span> that solve real problems.
                </p>
                <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-200">
                  I focus on building reliable, maintainable software with clean code and practical solutions, while continuously growing across the full stack.
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Link 
              href="/projects" 
              className="group bg-gradient-to-r from-indigo-600 to-sky-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:from-indigo-700 hover:to-sky-600 transition flex items-center gap-2 shadow-lg shadow-indigo-500/30"
            >
              View My Work
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/contact" 
              className="border border-slate-300 text-slate-700 px-8 py-3.5 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition dark:border-slate-600 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-white"
            >
              Start a Project
            </Link>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-20">
          <h3 className="text-center text-xl font-semibold mb-8 text-gray-700 dark:text-slate-200">Built With Modern Technologies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'React/Next.js',
              'Vue.js',
              'TypeScript',
              'JavaScript',
              'HTML/CSS',
              'Node.js',
              'Python',
              'PHP',
              'C#',
              'PostgreSQL',
              'MySQL',
              'SQLite',
              'AWS',
              'Docker',
              'Git'
            ].map((tech) => (
              <div 
                key={tech} 
                className="rounded-xl px-5 py-2.5 border text-sm font-medium transition
                  bg-white text-slate-800 border-slate-200 hover:border-indigo-300 hover:text-indigo-600
                  dark:bg-slate-900/70 dark:text-slate-100 dark:border-slate-700/80 dark:hover:border-indigo-400/70 dark:hover:text-indigo-200
                  shadow-[0_0_0_1px_rgba(99,102,241,0.05)] dark:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white border-y border-gray-100 dark:bg-slate-950 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">What I Do</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="text-center p-6">
                <div className="inline-flex p-4 bg-indigo-50 text-indigo-600 rounded-2xl mb-4 dark:bg-indigo-500/10 dark:text-indigo-300">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                <p className="text-gray-600 dark:text-slate-300">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h3 className="text-3xl font-bold">Featured Projects</h3>
            <p className="text-gray-600 mt-2 dark:text-slate-300">Real systems solving real problems</p>
          </div>
          <Link 
            href="/projects" 
            className="text-indigo-600 font-semibold hover:underline flex items-center gap-1 dark:text-indigo-300"
          >
            View all projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-indigo-50 to-sky-50 rounded-3xl p-12 dark:from-slate-900 dark:to-slate-950">
          <div className="inline-flex items-center gap-2 text-indigo-600 bg-white px-3 py-1.5 rounded-full text-xs font-semibold mb-4 dark:bg-slate-900 dark:text-indigo-300">
            <Sparkles className="h-4 w-4" />
            Fast, reliable, scalable
          </div>
          <h3 className="text-3xl md:text-4xl font-bold mb-6">Ready to build something impactful?</h3>
          <p className="text-gray-700 mb-8 text-lg max-w-2xl mx-auto dark:text-slate-300">
            Whether it's a new application, system architecture, or optimizing an existing project, 
            I approach each challenge with logical thinking and clean implementation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/contact" 
              className="bg-gradient-to-r from-indigo-600 to-sky-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:from-indigo-700 hover:to-sky-600 transition shadow-md shadow-indigo-200 dark:shadow-indigo-900/40"
            >
              Start a Conversation
            </Link>
            <Link 
              href="/systems" 
              className="border-2 border-indigo-600 text-indigo-600 px-8 py-3.5 rounded-lg font-semibold hover:bg-indigo-50 transition dark:text-indigo-300 dark:border-indigo-400 dark:hover:bg-indigo-500/10"
            >
              See My Approach
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

