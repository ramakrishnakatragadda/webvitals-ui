import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Gauge, Lightbulb, TrendingUp } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import Alert from '../components/Alert';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';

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

      const encodedUrl = encodeURIComponent(url);
      axios
        .get(`${API_BASE_URL}/api/lighthouse/${encodedUrl}`)
        .then((response) => {
          const reportId = response.data.reportId;
          navigate(`/report/${reportId}`, {
            state: { reportData: response.data },
          });
        })
        .catch((error) => {
          const errorMsg =
            error.response?.data?.details ||
            error.response?.data?.error ||
            'Failed to analyze the URL. Please try again later.';
          navigate('/', { state: { error: errorMsg }, replace: true });
        });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
            Understand your web performance <br className="hidden sm:block" />
            in plain English
          </h1>
          <p className="text-lg sm:text-xl text-gray-600">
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

          <form onSubmit={handleSubmit} className="mt-12 max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="url"
                value={url}
                onChange={(event) => setUrl(event.target.value.trim())}
                placeholder="https://example.com"
                className="flex-1 px-6 py-4 rounded-lg border border-gray-300 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
                autoFocus
              />
              <button
                type="submit"
                className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg shadow-sm whitespace-nowrap"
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
            description="Measure LCP, CLS, and responsiveness metrics."
          />
          <FeatureCard
            Icon={Lightbulb}
            title="Smart Insights"
            description="We explain what is slow and why."
          />
          <FeatureCard
            Icon={TrendingUp}
            title="Track Over Time"
            description="See how performance changes across releases."
          />
        </div>

        <footer className="text-center pt-12 border-t border-gray-200">
          <div className="flex justify-center gap-8 text-sm text-gray-500">
            <button className="hover:text-gray-900 transition-colors cursor-pointer bg-none border-none p-0">
              Privacy
            </button>
            <button className="hover:text-gray-900 transition-colors cursor-pointer bg-none border-none p-0">
              Terms
            </button>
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
