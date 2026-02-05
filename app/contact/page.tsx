import { Mail, MapPin, Phone, Rocket } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen py-12 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6 dark:bg-indigo-500/10 dark:text-indigo-200">
          Let's build something
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto dark:text-slate-300">
          Tell me about your idea, the challenge, or the system you want to improve. I reply fast with clear next steps.
        </p>
      </div>

      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 dark:bg-slate-900 dark:border-slate-800">
            <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-xl mb-4 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <p className="text-gray-600 mb-4 dark:text-slate-300">For project inquiries, proposals, or partnerships.</p>
            <div className="font-semibold text-gray-900 dark:text-white">jay@realjay.com</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-6 dark:bg-slate-900 dark:border-slate-800">
            <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-xl mb-4 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Phone className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold mb-2">Availability</h3>
            <p className="text-gray-600 dark:text-slate-300">Currently booking new projects for the next 2 to 4 weeks.</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-6 dark:bg-slate-900 dark:border-slate-800">
            <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-xl mb-4 dark:bg-indigo-500/10 dark:text-indigo-300">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold mb-2">Location</h3>
            <p className="text-gray-600 dark:text-slate-300">Remote first, open to hybrid work in the US.</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-3xl p-8 dark:bg-slate-900 dark:border-slate-800">
          <div className="flex items-center gap-3 text-indigo-600 font-semibold mb-6 dark:text-indigo-300">
            <Rocket className="h-5 w-5" />
            Send a message
          </div>
          <form className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-slate-200">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-slate-200">Email</label>
                <input
                  type="email"
                  placeholder="you@email.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-slate-200">Project Type</label>
              <input
                type="text"
                placeholder="Web app, backend, system design"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-slate-200">Message</label>
              <textarea
                rows={5}
                placeholder="Share goals, timeline, or any details that help."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <button
              type="button"
              className="w-full bg-gradient-to-r from-indigo-600 to-sky-500 text-white px-6 py-3.5 rounded-lg font-semibold hover:from-indigo-700 hover:to-sky-600 transition shadow-md shadow-indigo-200 dark:shadow-indigo-900/40"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
