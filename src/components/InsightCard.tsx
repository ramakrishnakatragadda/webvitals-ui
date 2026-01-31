import { AlertTriangle, Info } from 'lucide-react';

interface InsightCardProps {
  title: string;
  description: string;
  suggestions: string[];
  severity: 'high' | 'medium' | 'low';
}

const InsightCard = ({ title, description, suggestions, severity }: InsightCardProps) => {
  const borderColors = {
    high: 'border-l-red-500',
    medium: 'border-l-amber-500',
    low: 'border-l-blue-500',
  };

  const iconColors = {
    high: 'text-red-500',
    medium: 'text-amber-500',
    low: 'text-blue-500',
  };

  const Icon = severity === 'low' ? Info : AlertTriangle;

  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 border-l-4 ${borderColors[severity]} p-6 shadow-sm`}
    >
      <div className="flex items-start gap-4">
        <div className={`mt-0.5 ${iconColors[severity]}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg mb-2">{title}</h3>
          <p className="text-gray-600 text-sm mb-4">{description}</p>

          <div className="bg-gray-50 rounded-md p-4">
            <h4 className="text-sm text-gray-700 mb-2">Suggested actions:</h4>
            <ul className="space-y-1.5">
              {suggestions.map((suggestion) => (
                <li
                  key={suggestion}
                  className="text-sm text-gray-600 flex items-start"
                >
                  <span className="text-gray-400 mr-2">•</span>
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InsightCard;
