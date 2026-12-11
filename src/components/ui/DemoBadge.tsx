import React from 'react';

type BadgeVariant = 'demo' | 'sample' | 'coming-soon' | 'preview' | 'official';

export function DemoBadge({
  variant = 'demo',
  label,
}: {
  variant?: BadgeVariant;
  label?: string;
}) {
  const styles: Record<BadgeVariant, { wrap: string; dot: string; text: string }> = {
    demo: {
      wrap: 'bg-red-50 border-red-200 text-[#A92332]',
      dot: 'bg-[#A92332]',
      text: label || 'DEMO',
    },
    sample: {
      wrap: 'bg-red-50 border-red-200 text-[#A92332]',
      dot: 'bg-[#A92332]',
      text: label || 'SAMPLE DATA',
    },
    'coming-soon': {
      wrap: 'bg-amber-50 border-amber-200 text-amber-800',
      dot: 'bg-amber-500',
      text: label || 'COMING SOON',
    },
    preview: {
      wrap: 'bg-[#F1F3F6] border-[#E2E6EC] text-[#172C50]',
      dot: 'bg-[#172C50]',
      text: label || 'PREVIEW',
    },
    official: {
      wrap: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      dot: 'bg-emerald-600',
      text: label || 'OFFICIAL RSV DATA',
    },
  };

  const s = styles[variant];
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] ${s.wrap}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      <span>{s.text}</span>
    </span>
  );
}
