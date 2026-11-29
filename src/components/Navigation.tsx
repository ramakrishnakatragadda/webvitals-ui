import { Gauge, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-lg sm:text-xl font-semibold text-gray-900">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600">
              <Gauge className="w-5 h-5 text-white" aria-hidden="true" />
            </span>
            WebVitals Doctor
          </Link>
          <div className="flex items-center gap-5 sm:gap-6">
            <a
              href="https://linkedin.com/in/ramakrishnakatragadda/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
            >
              About
            </a>
            <a
              href="https://github.com/ramakrishnakatragadda/webvitals-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="View source on GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
