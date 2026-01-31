interface StatusBadgeProps {
  status: 'good' | 'needs-improvement' | 'poor';
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const styles = {
    good: 'bg-green-100 text-green-800 border-green-200',
    'needs-improvement': 'bg-amber-100 text-amber-800 border-amber-200',
    poor: 'bg-red-100 text-red-800 border-red-200',
  };

  const labels = {
    good: 'Good',
    'needs-improvement': 'Needs Improvement',
    poor: 'Poor',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

export default StatusBadge;
