import { Brain, Cpu, GitBranch, Shield, Zap, BarChart } from 'lucide-react';
import Link from 'next/link';

export default function SystemsPage() {
  const principles = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "Logical Problem Decomposition",
      description: "Breaking complex problems into manageable, logical components before writing any code.",
      examples: ["Requirement analysis", "System boundaries definition", "Data flow mapping"]
    },
    {
      icon: <Cpu className="h-6 w-6" />,
      title: "Scalable Architecture",
      description: "Designing systems that can handle growth without major refactoring.",
      examples: ["Microservices planning", "Database sharding strategies", "Caching layers"]
    },
    {
      icon: <GitBranch className="h-6 w-6" />,
      title: "Maintainable Code Structure",
      description: "Creating codebases that are easy to understand, modify, and extend by other developers.",
      examples: ["Modular design", "Clear abstraction layers", "Consistent patterns"]
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Robustness & Error Handling",
      description: "Building systems that fail gracefully and provide meaningful feedback.",
      examples: ["Comprehensive logging", "Circuit breakers", "Retry mechanisms"]
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Performance Optimization",
      description: "Proactively identifying and addressing performance bottlenecks.",
      examples: ["Query optimization", "Lazy loading", "Efficient algorithms"]
    },
    {
      icon: <BarChart className="h-6 w-6" />,
      title: "Data-Driven Decisions",
      description: "Using metrics and monitoring to inform architectural choices.",
      examples: ["Performance monitoring", "User behavior analytics", "System health dashboards"]
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6 dark:bg-indigo-500/10 dark:text-indigo-200">
          Systems Philosophy
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Systems <span className="text-indigo-600">Thinking</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto dark:text-slate-300">
          My approach to software development goes beyond writing code. It's about understanding
          the entire ecosystem -- from user needs to infrastructure constraints -- and designing
          solutions that are scalable, maintainable, and efficient.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {principles.map((principle, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition dark:bg-slate-900 dark:border-slate-800">
            <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-xl mb-4 dark:bg-indigo-500/10 dark:text-indigo-300">
              {principle.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{principle.title}</h3>
            <p className="text-gray-600 mb-4 dark:text-slate-300">{principle.description}</p>
            <ul className="space-y-2">
              {principle.examples.map((example, exIdx) => (
                <li key={exIdx} className="flex items-start text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 dark:text-slate-200">{example}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-sky-50 rounded-3xl p-8 md:p-12 dark:from-slate-900 dark:to-slate-950">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-6">See This Thinking in Action</h3>
          <p className="text-gray-700 mb-8 dark:text-slate-300">
            Each of my projects applies these principles. The case studies show how abstract
            system thinking translates into concrete, working solutions.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-sky-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:from-indigo-700 hover:to-sky-600 transition shadow-md shadow-indigo-200 dark:shadow-indigo-900/40"
          >
            Explore Project Case Studies
            <span>-&gt;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
