import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  className?: string;
}

const StatsCard = ({ title, value, icon, className }: StatsCardProps) => {
  return (
    <Card className={cn(
      "p-6 bg-gradient-card shadow-card transition-all duration-300 hover:scale-105 hover:shadow-[0_0_12px_3px_rgba(255,215,0,0.35)]",
      className
    )}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <p className="text-2xl font-bold text-gradient">{value}</p>
        </div>
        {icon && (
          <div className="text-primary/70">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatsCard;
