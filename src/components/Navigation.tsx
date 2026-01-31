import { Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl">
            WebVitals Doctor
          </Link>
          {/* <div className="flex items-center gap-6">
            <a
              href="/docs"
              className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
            >
              Docs
            </a>
            <a
              href="/about"
              className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
            >
              About
            </a>
            <a
              href="https://github.com/ramakrishnakatragadda/web-performance-analyzer"
              className="text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div> */}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
