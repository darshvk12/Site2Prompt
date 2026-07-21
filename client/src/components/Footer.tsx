import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';
const Footer = () => (
  <footer className="mt-24 border-t border-white/10 bg-gradient-to-t from-[#09050f] via-[#0f0a1a] to-transparent text-slate-300">
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <Link to = '/'>
              <img src={assets.logo} alt="logo" className='h-5 sm:h-7' />
              </Link> 
          <p className="mt-4 max-w-sm text-sm text-slate-400">
            Build modern websites faster with AI-powered creation, responsive layouts, and polished launch flows.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Product</p>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
            <a href="#projects" className="transition hover:text-white">Projects</a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Company</p>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
            <a href="#terms" className="transition hover:text-white">Terms</a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex sm:items-center sm:justify-between">
        <p>© 2026 Prompt2Site. All rights reserved.</p>
        <div className="mt-4 flex flex-wrap items-center gap-4 sm:mt-0">
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="transition hover:text-white">Twitter</a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="transition hover:text-white">GitHub</a>
          <a href="mailto:support@sitebuilder.com" className="transition hover:text-white">support@sitebuilder.com</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;