import React from 'react';
import { Heart, Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Tagline */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-rose-400" />
              <span className="font-bold text-xl">Tikvah Counseling</span>
            </div>
            <p className="text-slate-300 mb-4 leading-relaxed">
              Where hope meets healing. Compassionate Christian counseling for women and teen girls 
              navigating life's challenges with faith, strength, and resilience.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-rose-400 transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-rose-400 transition-colors"
              >
                <Facebook className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {[
                { path: '/', label: 'Home' },
                { path: '/about', label: 'About Sarah' },
                { path: '/services', label: 'Services' },
                { path: '/getting-started', label: 'Getting Started' },
                { path: '/faq', label: 'FAQ' },
                { path: '/contact', label: 'Contact' }
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-slate-300 hover:text-rose-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center text-slate-300">
                <Mail className="h-5 w-5 mr-3 text-rose-400 flex-shrink-0" />
                <a
                  href="mailto:sarah@tikvahcounseling.com"
                  className="hover:text-rose-400 transition-colors"
                >
                  sarah@tikvahcounseling.com
                </a>
              </div>
              <div className="flex items-center text-slate-300">
                <Phone className="h-5 w-5 mr-3 text-rose-400 flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="hover:text-rose-400 transition-colors"
                >
                  (123) 456-7890
                </a>
              </div>
              <div className="flex items-center text-slate-300">
                <MapPin className="h-5 w-5 mr-3 text-rose-400 flex-shrink-0" />
                <span>Virtual Services - Florida</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center">
          <p className="text-slate-400">
            © {new Date().getFullYear()} Tikvah Counseling. All rights reserved. | 
            Licensed in Florida | Telehealth Services Available
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Professional counseling services provided by Sarah, Licensed Clinical Social Worker
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Powered by{' '}
            <a
              href="http://www.samcreative-solutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-rose-400 transition-colors"
            >
              SAM CREATIVE
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;