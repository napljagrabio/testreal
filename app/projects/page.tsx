'use client';

import { useState } from 'react';
import { projects } from '@/lib/projects';
import ProjectCard from '@/components/ProjectCard';

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'system', label: 'Systems Architecture' },
  { id: 'fullstack', label: 'Full-Stack Apps' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'frontend', label: 'Frontend Experiences' },
  { id: 'tool', label: 'Developer Tools' }
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category.includes(selectedCategory as any));

  return (
    <div className="min-h-screen py-12 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-5 dark:bg-indigo-500/10 dark:text-indigo-200">
          Portfolio Highlights
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Project Portfolio</h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto dark:text-slate-300">
          Each project represents a unique challenge solved with clean architecture, 
          scalable design, and efficient implementation. Click into any case study to see the technical details.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white border border-gray-200 rounded-2xl p-5 text-center dark:bg-slate-900 dark:border-slate-800">
          <div className="text-3xl font-bold text-indigo-600">{projects.length}</div>
          <div className="text-gray-600 text-sm dark:text-slate-300">Projects Completed</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-5 text-center dark:bg-slate-900 dark:border-slate-800">
          <div className="text-3xl font-bold text-indigo-600">
            {projects.filter(p => p.category.includes('system')).length}
          </div>
          <div className="text-gray-600 text-sm dark:text-slate-300">Complex Systems</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-5 text-center dark:bg-slate-900 dark:border-slate-800">
          <div className="text-3xl font-bold text-indigo-600">
            {new Set(projects.flatMap(p => p.tech)).size}+
          </div>
          <div className="text-gray-600 text-sm dark:text-slate-300">Technologies Used</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-5 text-center dark:bg-slate-900 dark:border-slate-800">
          <div className="text-3xl font-bold text-indigo-600">
            {projects.filter(p => p.demoUrl).length}
          </div>
          <div className="text-gray-600 text-sm dark:text-slate-300">Live Demos</div>
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${
              selectedCategory === category.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <div className="text-gray-400 mb-4 dark:text-slate-500">No projects in this category yet.</div>
          <button 
            onClick={() => setSelectedCategory('all')}
            className="text-indigo-600 hover:underline dark:text-indigo-300"
          >
            View all projects
          </button>
        </div>
      )}

      <div className="mt-16 text-center text-gray-500 text-sm dark:text-slate-400">
        More case studies are added every month as new systems ship.
      </div>
    </div>
  );
}
