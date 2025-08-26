import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";
import { mockCafeInfo } from "../mock";

const Footer = () => {
  return (
    <footer className="bg-surface-background-dark text-text-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-bold text-white mb-4 block">
              ShuttleBites
            </Link>
            <p className="text-text-subtle-dark mb-4 max-w-md">
              {mockCafeInfo.description}
            </p>
            <div className="flex space-x-4">
              <a
                href={`https://instagram.com/${mockCafeInfo.socialMedia.instagram.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-subtle-dark hover:text-white transition-colors duration-200"
              >
                <Instagram size={20} />
              </a>
              <a
                href={`https://facebook.com/${mockCafeInfo.socialMedia.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-subtle-dark hover:text-white transition-colors duration-200"
              >
                <Facebook size={20} />
              </a>
              <a
                href={`https://twitter.com/${mockCafeInfo.socialMedia.twitter.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-subtle-dark hover:text-white transition-colors duration-200"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["Menu", "About", "Gallery", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-text-subtle-dark hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-text-subtle-dark" />
                <span className="text-text-subtle-dark">{mockCafeInfo.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-text-subtle-dark" />
                <span className="text-text-subtle-dark">{mockCafeInfo.email}</span>
              </li>
            </ul>
            <div className="mt-4">
              <h4 className="text-white font-medium mb-2">Hours</h4>
              <p className="text-text-subtle-dark text-sm">
                Mon-Fri: {mockCafeInfo.hours.weekdays}
              </p>
              <p className="text-text-subtle-dark text-sm">
                Sat-Sun: {mockCafeInfo.hours.weekends}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-text-subtle-dark">
            © 2025 ShuttleBites. All rights reserved. | Powered by cloud kitchen technology
          </p>
          <Link 
            to="/admin/login" 
            className="text-xs text-text-subtle-dark hover:text-white transition-colors duration-200 mt-2 inline-block"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;