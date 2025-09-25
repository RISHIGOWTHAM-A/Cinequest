import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Footer: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const footerLinks = {
    'FAQ': '#',
    'Investor Relations': '#',
    'Privacy': '#',
    'Speed Test': '#',
    'Help Centre': '#',
    'Jobs': '#',
    'Cookie Preferences': '#',
    'Legal Notices': '#',
    'Account': '#',
    'Ways to Watch': '#',
    'Corporate Information': '#',
    'Only on Netflix': '#',
    'Media Centre': '#',
    'Terms of Use': '#',
    'Contact Us': '#',
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLanguageSelect = (lang: string) => {
    setSelectedLanguage(lang);
    setIsDropdownOpen(false);
  };

  return (
    <footer className="bg-black text-gray-400 py-10 px-4 md:px-12 lg:px-24 border-t border-t-gray-700">
      <div className="max-w-[1000px] mx-auto">
        {/* Contact Info */}
        <p className="mb-8">
          Questions? Call <a href="tel:000-800-919-1743" className="hover:underline">000-800-919-1743</a>
        </p>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-8">
          {Object.keys(footerLinks).map((link, index) => (
            <a key={index} href={footerLinks[link as keyof typeof footerLinks]} className="hover:underline">
              {link}
            </a>
          ))}
        </div>

        {/* Language Selector */}
        <div className="relative mb-8 w-fit">
          <button
            onClick={toggleDropdown}
            className="flex items-center bg-transparent border border-gray-400 text-gray-400 rounded py-2 px-4 hover:bg-gray-800 transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe mr-2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
              <path d="M2 12h20"/>
            </svg>
            {selectedLanguage}
            <ChevronDown className={`ml-2 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} size={20} />
          </button>
          {isDropdownOpen && (
            <div className="absolute bottom-full mb-2 w-full bg-[#111] border border-gray-700 rounded shadow-lg z-10">
              <button
                onClick={() => handleLanguageSelect('English')}
                className="w-full text-left py-2 px-4 hover:bg-gray-700"
              >
                English
              </button>
              <button
                onClick={() => handleLanguageSelect('हिंदी')}
                className="w-full text-left py-2 px-4 hover:bg-gray-700"
              >
                हिंदी
              </button>
            </div>
          )}
        </div>

        {/* Copyright */}
        <p className="text-xs">
          Netflix India
        </p>
      </div>
    </footer>
  );
};

export default Footer;