import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Loader2 } from 'lucide-react';

const steps = [
  'Fetching page',
  'Measuring load performance',
  'Analyzing layout stability',
  'Generating insights',
];

const StepItem = ({ step, index }: { step: string; index: number }) => {
  // Lighthouse runs take ~15-30s, so pace the steps to roughly match.
  const delay = index * 6000;

  return (
    <div
      className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 transition-all"
      style={{
        animation: `fadeIn 0.5s ease-out ${delay}ms both`,
      }}
    >
      <div
        className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all"
        style={{
          animation: `checkIn 0.5s ease-out ${delay + 5000}ms both`,
        }}
      >
        <Check
          className="w-3 h-3 text-white opacity-0"
          style={{
            animation: `fadeIn 0.3s ease-out ${delay + 5200}ms both`,
          }}
        />
      </div>
      <span className="text-sm text-gray-700">{step}</span>
    </div>
  );
};

const Loading = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoading } = (location.state as { isLoading?: boolean }) || {};

  useEffect(() => {
    if (!isLoading) {
      navigate('/', { replace: true });
    }
  }, [isLoading, navigate]);

  if (!isLoading) {
    return null;
  }

  return (
    <div className="flex-1 bg-gray-50 flex items-center justify-center py-12">
      <div className="max-w-lg w-full mx-4 sm:mx-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-lg">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            </div>
            <h2 className="text-2xl mb-2">Running performance audit…</h2>
            <p className="text-gray-600 text-sm">
              Running a Google Lighthouse audit, collecting metrics and
              analyzing bottlenecks. This usually takes 15–30 seconds.
            </p>
          </div>

          <div className="space-y-4">
            {steps.map((step, index) => (
              <StepItem key={step} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
