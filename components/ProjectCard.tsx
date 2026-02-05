import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '@/lib/projects';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 dark:bg-slate-900 dark:border-slate-800 dark:hover:border-slate-700">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition dark:text-white dark:group-hover:text-indigo-300">
            {project.title}
          </h3>
          <p className="text-gray-600 text-sm mt-1 dark:text-slate-300">{project.tagline}</p>
        </div>
        <span className="bg-indigo-50 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full dark:bg-indigo-500/10 dark:text-indigo-200">
          {project.category[0]}
        </span>
      </div>
      
      <p className="text-gray-700 mb-5 line-clamp-2 dark:text-slate-200">{project.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.slice(0, 5).map((tech) => (
          <span 
            key={tech} 
            className="text-xs font-medium rounded-xl px-3 py-1.5 border transition
              bg-white text-slate-800 border-slate-200 hover:border-indigo-300 hover:text-indigo-600
              dark:bg-slate-900/70 dark:text-slate-100 dark:border-slate-700/80 dark:hover:border-indigo-400/70 dark:hover:text-indigo-200
              shadow-[0_0_0_1px_rgba(99,102,241,0.05)] dark:shadow-[0_0_12px_rgba(59,130,246,0.15)]"
          >
            {tech}
          </span>
        ))}
      </div>
      
      <div className="space-y-3 mb-6">
        {project.results.map((result, idx) => (
          <div key={idx} className="flex items-start">
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5 dark:bg-emerald-900/40">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
            </div>
            <span className="text-sm text-gray-700 dark:text-slate-200">{result}</span>
          </div>
        ))}
      </div>
      
      <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-slate-800">
        <Link 
          href={`/projects/${project.slug}`}
          className="flex-1 text-center bg-indigo-600 text-white font-medium py-2.5 rounded-lg hover:bg-indigo-700 transition shadow-sm"
        >
          View Case Study
        </Link>
        
        <div className="flex gap-2">
          {project.demoUrl && (
            <a 
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 border border-gray-300 rounded-lg hover:border-indigo-600 hover:text-indigo-600 transition dark:border-slate-700 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
              title="Live Demo"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.githubUrl && (
            <a 
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 border border-gray-300 rounded-lg hover:border-gray-800 hover:text-gray-800 transition dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-400 dark:hover:text-slate-100"
              title="Source Code"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
