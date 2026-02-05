import Link from 'next/link';
import { Brain, Code2, Rocket, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "Systems First",
      description: "Every build starts with clear system boundaries, data flow, and realistic scale targets."
    },
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "Clean Execution",
      description: "Readable code, consistent patterns, and strong defaults that teams can extend."
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "Reliable By Design",
      description: "Stability, observability, and performance baked into the foundation."
    }
  ];

  const skillGroups = [
    {
      title: "Languages",
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "PHP", "C#"]
    },
    {
      title: "Frontend",
      items: ["React.js", "Next.js", "Vue.js"]
    },
    {
      title: "Backend",
      items: ["Node.js", "Laravel", "Express.js", "NestJS", "ASP.NET Core"]
    },
    {
      title: "Mobile",
      items: ["Flutter (Dart)", "React Native", "Xamarin / .NET MAUI"]
    },
    {
      title: "Desktop",
      items: ["C# WPF / WinForms", "Python Tkinter / PyQt"]
    },
    {
      title: "Databases",
      items: ["PostgreSQL", "MySQL", "SQLite", "Firebase"]
    },
    {
      title: "Dev Environments",
      items: ["Docker", "Docker Compose"]
    },
    {
      title: "Version Control",
      items: ["Git", "GitHub"]
    },
    {
      title: "Package Managers",
      items: ["npm", "pip", "NuGet", "apt"]
    },
    {
      title: "API & Testing",
      items: ["Postman", "Swagger / OpenAPI", "curl"]
    },
    {
      title: "Debugging & Browsers",
      items: ["Chrome DevTools", "Chrome", "Responsive design tools"]
    },
    {
      title: "Cloud & Deploy",
      items: ["AWS CodeDeploy", "AWS CLI", "Azure CLI", "gcloud CLI", "Serverless Framework"]
    },
    {
      title: "Tools",
      items: [
        "Visual Studio Code",
        "Visual Studio 2022",
        "Windows Terminal",
        "Git Bash",
        "PowerShell",
        "Figma",
        "Android Studio",
        "VirtualBox",
        "VMware",
        "Dropbox",
        "Google Drive",
        "OneDrive",
        "GitHub Copilot",
        "ChatGPT",
        "DBeaver",
        "TablePlus",
        "pgAdmin",
        "MySQL Workbench"
      ]
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center mb-16">
        <div>
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6 dark:bg-indigo-500/10 dark:text-indigo-200">
            About Jay
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            I build scalable software with a focus on clarity, performance, and long-term maintainability.
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed mb-6 dark:text-slate-300">
            I am a full-stack developer who loves turning complex requirements into
            clean, dependable systems. My work spans product platforms, internal tools,
            and high-throughput backends where reliability matters.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="bg-gradient-to-r from-indigo-600 to-sky-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-sky-600 transition shadow-md shadow-indigo-200 dark:shadow-indigo-900/40"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="border-2 border-gray-300 px-6 py-3 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition dark:border-slate-700 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
            >
              Work With Me
            </Link>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-3xl p-8 dark:bg-slate-900 dark:border-slate-800">
          <div className="grid grid-cols-2 gap-6 text-center">
            <div className="bg-gray-50 rounded-2xl p-5 dark:bg-slate-800">
              <div className="text-3xl font-bold text-indigo-600">8+</div>
              <div className="text-gray-600 text-sm dark:text-slate-300">Systems Delivered</div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5 dark:bg-slate-800">
              <div className="text-3xl font-bold text-indigo-600">4+</div>
              <div className="text-gray-600 text-sm dark:text-slate-300">Industries Served</div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5 dark:bg-slate-800">
              <div className="text-3xl font-bold text-indigo-600">99.9%</div>
              <div className="text-gray-600 text-sm dark:text-slate-300">Uptime Targets</div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-5 dark:bg-slate-800">
              <div className="text-3xl font-bold text-indigo-600">24-72h</div>
              <div className="text-gray-600 text-sm dark:text-slate-300">Initial MVP Builds</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {values.map((value) => (
          <div key={value.title} className="bg-white border border-gray-200 rounded-2xl p-6 dark:bg-slate-900 dark:border-slate-800">
            <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-xl mb-4 dark:bg-indigo-500/10 dark:text-indigo-300">
              {value.icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{value.title}</h3>
            <p className="text-gray-600 dark:text-slate-300">{value.description}</p>
          </div>
        ))}
      </div>

      <div className="mb-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-4 dark:bg-indigo-500/10 dark:text-indigo-200">
            Skills / Tools
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Skills & Tools I Use</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto dark:text-slate-300">
            A focused stack across frontend, backend, mobile, and deployment, plus the tools I use day to day.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.title} className="bg-white border border-gray-200 rounded-2xl p-6 dark:bg-slate-900 dark:border-slate-800">
              <h3 className="text-lg font-bold mb-3">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl px-3.5 py-1.5 text-sm font-medium transition
                      bg-white text-slate-800 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600
                      dark:bg-slate-900/70 dark:text-slate-100 dark:border-slate-700/80 dark:hover:border-indigo-400/70 dark:hover:text-indigo-200
                      shadow-[0_0_0_1px_rgba(99,102,241,0.05)] dark:shadow-[0_0_16px_rgba(59,130,246,0.15)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-sky-50 rounded-3xl p-8 md:p-12 dark:from-slate-900 dark:to-slate-950">
        <div className="flex items-center gap-3 text-indigo-600 font-semibold mb-4 dark:text-indigo-300">
          <Rocket className="h-5 w-5" />
          How I Work
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-200 dark:bg-slate-900 dark:border-slate-800">
            <div className="text-xs font-semibold text-gray-500 mb-2 dark:text-slate-400">01</div>
            <h4 className="text-lg font-bold mb-2">Discovery</h4>
            <p className="text-gray-600 text-sm dark:text-slate-300">
              Clarify outcomes, constraints, and data needs before any architecture decisions.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-200 dark:bg-slate-900 dark:border-slate-800">
            <div className="text-xs font-semibold text-gray-500 mb-2 dark:text-slate-400">02</div>
            <h4 className="text-lg font-bold mb-2">System Design</h4>
            <p className="text-gray-600 text-sm dark:text-slate-300">
              Define services, APIs, and workflows so the system is predictable and scalable.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-200 dark:bg-slate-900 dark:border-slate-800">
            <div className="text-xs font-semibold text-gray-500 mb-2 dark:text-slate-400">03</div>
            <h4 className="text-lg font-bold mb-2">Ship & Iterate</h4>
            <p className="text-gray-600 text-sm dark:text-slate-300">
              Build fast, measure performance, and improve continuously with reliable releases.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
