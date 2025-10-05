import Image from 'next/image';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2 text-foreground', className)}>
      {/* El SVG o Imagen irá aquí */}
      <span className="text-xl font-bold font-headline">IntegrumPsi</span>
    </div>
  );
}
