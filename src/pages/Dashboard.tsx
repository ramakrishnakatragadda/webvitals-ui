import { ArrowLeft, RotateCw, TrendingUp } from 'lucide-react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import ScoreCircle from '../components/ScoreCircle';
import MetricCard from '../components/MetricCard';
import InsightCard from '../components/InsightCard';
import Alert from '../components/Alert';
import { useState, useEffect } from 'react';
import { getStoredReport, runAnalysis } from '../api/analyze';

interface TimelineItem {
  phase: string;
  time: number;
  color: string;
}

interface OpportunityItem {
  title: string;
  savings: string;
  type: 'Critical' | 'High' | 'Medium' | 'Low';
}

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const { state } = location;
  // Navigation state is lost on refresh / shared links, so fall back to the session copy.
  const data = state?.reportData ?? getStoredReport(id);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (state?.error) {
      setError(state.error);
      globalThis.history.replaceState({ reportData: data }, document.title);
    }
  }, [state?.error, data]);

  if (!data) {
    return (
      <div className="flex-1 bg-gray-50 flex items-center justify-center px-4 sm:px-6 py-12">
        <div className="max-w-md w-full bg-white rounded-lg border border-gray-200 p-5 sm:p-8 shadow-sm text-center">
          <h1 className="text-2xl mb-2">Report not available</h1>
          <p className="text-gray-600 mb-6">
            This report is no longer in this browser session. Run a new analysis to see fresh results.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Analyze a site
          </Link>
        </div>
      </div>
    );
  }

  const maxTimelineSeconds = Math.max(
    1,
    ...((data.timeline as TimelineItem[]) || []).map((item) => item.time),
  );

  const formatHistoryLabel = (iso?: string, fallback?: string) =>
    iso
      ? new Date(iso).toLocaleString(undefined, {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        })
      : fallback;

  const history = ((data.history as { date: string; analyzedAt?: string; score: number }[]) || []).map(
    (entry) => ({ ...entry, date: formatHistoryLabel(entry.analyzedAt, entry.date) }),
  );

  const getOpportunityClassName = (type: string): string => {
    switch (type) {
      case 'Critical':
        return 'bg-red-100 text-red-800';
      case 'High':
        return 'bg-orange-100 text-orange-800';
      case 'Medium':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const handleRunAgain = () => {
    if (!data?.url) return;

    setError(null);
    navigate('/analyzing', { state: { isLoading: true } });

    runAnalysis(data.url, true)
      .then((report) => {
        navigate(`/report/${report.reportId}`, { state: { reportData: report } });
      })
      .catch((err: Error) => {
        navigate(`/report/${data.reportId}`, {
          state: { reportData: data, error: err.message },
          replace: true,
        });
      });
  };

  return (
    <div className="flex-1 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {error && (
          <Alert
            type="error"
            message={error}
            className="mb-6"
            onClose={() => setError(null)}
          />
        )}

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 sm:mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to home</span>
        </Link>

        <div className="bg-white rounded-lg border border-gray-200 p-5 sm:p-8 mb-6 sm:mb-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl mb-2">Performance Report</h1>
              <a
                href={data.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline break-all"
              >
                {data.url}
              </a>
              <p className="text-sm text-gray-500 mt-1">
                Analyzed on{' '}
                {data.analyzedAt ? new Date(data.analyzedAt).toLocaleString() : data.timestamp}
                {data.cached && ' (recent cached result)'}
              </p>
            </div>
            <button
              onClick={handleRunAgain}
              className="self-start shrink-0 flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
              <span className="text-sm">Run Again</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-5 sm:p-8 mb-6 sm:mb-8 shadow-sm">
          <div className="flex flex-col items-center">
            <h2 className="text-xl mb-6">Performance Score</h2>
            <ScoreCircle score={data.score} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {data.metrics.map((metric: any) => (
            <MetricCard key={metric.title} {...metric} />
          ))}
        </div>

        <div className="mb-10 sm:mb-12">
          <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6">What is hurting performance</h2>
          {data.insights && data.insights.length > 0 ? (
            <div className="space-y-4">
              {data.insights.map((insight: any) => (
                <InsightCard key={insight.title} {...insight} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-5 sm:p-8 shadow-sm">
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Great Performance!
                </h3>
                <p className="text-gray-600">
                  No major performance issues detected. Your site is performing
                  well across all metrics.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mb-10 sm:mb-12">
          <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6">Load Timeline</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-5 sm:p-8 shadow-sm mb-6">
            <div className="space-y-4">
              {data.timeline.map((item: TimelineItem) => (
                <div key={item.phase}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">{item.phase}</span>
                    <span className="text-sm">{item.time}s</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${Math.min(100, (item.time / maxTimelineSeconds) * 100)}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-5 sm:p-8 shadow-sm">
            <h3 className="text-lg mb-4">Top Performance Opportunities</h3>
            {data.opportunities && data.opportunities.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm text-gray-600">
                        Opportunity
                      </th>
                      <th className="text-left py-3 px-4 text-sm text-gray-600">
                        Estimated Savings
                      </th>
                      <th className="text-left py-3 px-4 text-sm text-gray-600">
                        Priority
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.opportunities.map((opp: OpportunityItem) => (
                      <tr
                        key={opp.title}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-3 px-4 text-sm">{opp.title}</td>
                        <td className="py-3 px-4 text-sm">{opp.savings}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${getOpportunityClassName(opp.type)}`}
                          >
                            {opp.type}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">
                  No significant optimization opportunities found. Your site is
                  well-optimized!
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mb-10 sm:mb-12">
          <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6">Performance Over Time</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-5 sm:p-8 shadow-sm">
            {history.length > 1 ? (
              <>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={history}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis
                        dataKey="date"
                        stroke="#6b7280"
                        style={{ fontSize: '12px' }}
                      />
                      <YAxis
                        domain={[0, 100]}
                        stroke="#6b7280"
                        style={{ fontSize: '12px' }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#ffffff',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          padding: '8px 12px',
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={{ fill: '#3b82f6', r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">Best Score</p>
                    <p className="text-2xl text-green-600">
                      {data.bestScore || data.score}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">Worst Score</p>
                    <p className="text-2xl text-red-600">
                      {data.worstScore || data.score}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">Last Change</p>
                    <p
                      className={`text-2xl ${(data.lastChange || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}
                    >
                      {(data.lastChange || 0) >= 0 ? '+' : ''}
                      {data.lastChange || 0}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                  <TrendingUp className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No History Yet
                </h3>
                <p className="text-gray-600 mb-4">
                  This is the first saved analysis for this URL. Run it again later
                  to start tracking performance over time.
                </p>
                <button
                  onClick={handleRunAgain}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  <RotateCw className="w-4 h-4" />
                  <span>Run Another Test</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
