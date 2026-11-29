import { Info } from 'lucide-react';
import StatusBadge  from './StatusBadge';
import * as Tooltip from '@radix-ui/react-tooltip';

interface MetricCardProps {
  title: string;
  subtitle: string;
  value: string;
  status: 'good' | 'needs-improvement' | 'poor';
  description?: string;
}

const MetricCard = ({ title, subtitle, value, status, description }: MetricCardProps) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="text-sm text-gray-600">{subtitle}</h3>
          <p className="text-2xl mt-1">{title}</p>
        </div>
        {description && (
          <Tooltip.Provider>
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  type="button"
                  aria-label={`About ${title}`}
                  className="text-gray-400 hover:text-gray-600 transition-colors cursor-help"
                >
                  <Info className="w-4 h-4" />
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  className="bg-gray-900 text-white px-3 py-2 rounded-md text-sm max-w-xs"
                  sideOffset={5}
                >
                  {description}
                  <Tooltip.Arrow className="fill-gray-900" />
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
          </Tooltip.Provider>
        )}
      </div>
      <div className="flex items-center justify-between mt-4">
        <span className="text-3xl">{value}</span>
        <StatusBadge status={status} />
      </div>
    </div>
  );
}

export default MetricCard;
