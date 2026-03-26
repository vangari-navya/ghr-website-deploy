import { Briefcase, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-primary text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white rounded-lg p-2">
                <Briefcase className="text-primary" size={24} />
              </div>
              <span className="text-lg font-semibold" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Recruitment
              </span>
            </div>
            <p className="text-white/80 mb-4">
              Connecting skilled IT professionals with top companies for over 10 years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-white/80 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="text-white/80 hover:text-white transition-colors">
                  Find a Job
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Our Services</h3>
            <ul className="space-y-2 text-white/80">
              <li>Hardware IT Jobs</li>
              <li>Software IT Jobs</li>
              <li>IT Consulting</li>
              <li>Career Guidance</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/80">
                <MapPin size={20} className="flex-shrink-0 mt-1" />
                <span>2nd Floor, Lenin Complex Bhagyanagar Colony, KPHB, Near Sai Baba Temple, Kukatpally, Hyderabad</span>
              </li>
              <li className="flex items-center gap-2 text-white/80">
                <Phone size={20} />
                <span>7989869915 , 7989492673</span>
              </li>
              <li className="flex items-center gap-2 text-white/80">
                <Mail size={20} />
                <span>Ghrittechnologies@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
          <p>&copy; {new Date().getFullYear()} Recruitment Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
