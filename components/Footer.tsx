
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-800 mt-12 py-6 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto text-center text-gray-500 text-sm">
        <p className="font-bold text-amber-500 mb-2">Moviezzade</p>
        <p>
          This app does not host any videos. All content is embedded from
          YouTube and belongs to their respective owners.
        </p>
        <p className="mt-1">
          This project is for educational and promotional purposes only. We respect YouTube's Terms of Service.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
