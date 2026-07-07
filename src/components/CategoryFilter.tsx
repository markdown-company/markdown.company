import { cn } from '@/lib/utils';

interface Props {
  categories: string[];
  active: string;
  onChange: (value: string) => void;
}

export default function CategoryFilter({ categories, active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {['All', ...categories].map((category) => {
        const isActive = active === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={cn(
              'border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] transition',
              isActive
                ? 'border-primary bg-primary text-primary-foreground shadow-ink'
                : 'border-border bg-background text-stone hover:border-primary/35 hover:text-foreground',
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
