import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Gauge, Lightbulb, TrendingUp } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import Alert from '../components/Alert';
import { runAnalysis } from '../api/analyze';

const Landing = () => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { error?: string } | null;
    if (state?.error) {
      setError(state.error);
      globalThis.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const urlPattern = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;

    if (urlPattern.test(url)) {
      setError(null);
      navigate('/analyzing', { state: { isLoading: true } });

      runAnalysis(url)
        .then((report) => {
          navigate(`/report/${report.reportId}`, { state: { reportData: report } });
        })
        .catch((err: Error) => {
          navigate('/', { state: { error: err.message }, replace: true });
        });
    } else {
      setError('Please enter a full URL starting with http:// or https://');
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            Understand your web performance <br className="hidden sm:block" />
            in plain English
          </h1>
          <p className="text-base sm:text-xl text-gray-600">
            Analyze Core Web Vitals and get actionable insights, not just
            scores.
          </p>

          {error && (
            <Alert
              type="error"
              message={error}
              className="mt-8 max-w-2xl mx-auto"
              onClose={() => setError(null)}
            />
          )}

          <form onSubmit={handleSubmit} className="mt-10 sm:mt-12 max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="url"
                value={url}
                onChange={(event) => setUrl(event.target.value.trim())}
                placeholder="https://example.com"
                aria-label="Website URL"
                className="flex-1 min-w-0 px-4 sm:px-6 py-3 sm:py-4 bg-white rounded-lg border border-gray-300 text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
                autoFocus
              />
              <button
                type="submit"
                className="px-8 py-3 sm:py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-colors text-base sm:text-lg font-medium shadow-sm whitespace-nowrap cursor-pointer"
              >
                Analyze Performance
              </button>
            </div>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <FeatureCard
            Icon={Gauge}
            title="Core Web Vitals"
            description="Measure LCP, CLS, TBT and FCP with Google Lighthouse."
          />
          <FeatureCard
            Icon={Lightbulb}
            title="Smart Insights"
            description="We explain what is slow, why, and what to fix first."
          />
          <FeatureCard
            Icon={TrendingUp}
            title="Track Over Time"
            description="See how your score changes across releases."
          />
        </div>

        <footer className="text-center pt-8 sm:pt-12 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-3">
            Audits run on Google Lighthouse via the PageSpeed Insights API.
          </p>
          <div className="flex justify-center gap-6 text-sm text-gray-500">
            <a
              href="https://github.com/ramakrishnakatragadda/webvitals-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/ramakrishnakatragadda/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900 transition-colors"
            >
              Contact
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Landing;
