import { Link } from 'react-router-dom';
import { Twitter, Instagram, Linkedin, Facebook } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <Link to="/" className="mb-6 block">
              <Logo />
            </Link>
            <p className="text-zinc-400 max-w-sm mb-8 text-lg">
              Built for one purpose turning your traffic into consistent, predictable revenue.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://x.com/Agekasri" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 hover:scale-110 active:scale-90 transition-all duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/agekasri?igsh=dzZxZHF4MG5jeHE=" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 hover:scale-110 active:scale-90 transition-all duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/kali-srivastav-b40759295/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 hover:scale-110 active:scale-90 transition-all duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/share/14ahzrfuzf9/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 hover:scale-110 active:scale-90 transition-all duration-200">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-zinc-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-zinc-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/pricing" className="text-zinc-400 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/privacy" className="text-zinc-400 hover:text-white transition-colors">Privacy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="text-zinc-400">Uttar Pradesh, Mirzapur</li>
              <li><a href="mailto:the.agekasri@gmail.com" className="text-zinc-400 hover:text-white transition-colors">the.agekasri@gmail.com</a></li>
              <li><a href="tel:+919696747606" className="text-zinc-400 hover:text-white transition-colors">+91 9696747606</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-zinc-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Agekasri. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-zinc-500 font-['Courier_New',_Courier,_monospace] uppercase tracking-wider">
            CRAFTED WITH PRECISION BY THE TEAM AT AGEKASRI
          </div>
        </div>
      </div>
    </footer>
  );
}
