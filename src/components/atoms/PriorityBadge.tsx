import { Badge } from '@/components/ui/badge';
import { Priority, PRIORITY_LABELS } from '@/domain/todo';

interface PriorityBadgeProps {
  priority: Priority;
}

const variantMap: Record<Priority, 'destructive' | 'secondary' | 'outline'> = {
  high: 'destructive',
  medium: 'secondary',
  low: 'outline',
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <Badge variant={variantMap[priority]}>
      {PRIORITY_LABELS[priority]}
    </Badge>
  );
}
