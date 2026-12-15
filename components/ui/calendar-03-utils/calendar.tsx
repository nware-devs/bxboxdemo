import React from 'react';
import { DayPicker } from 'react-day-picker';
import { es } from 'react-day-picker/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

export const Calendar: React.FC<CalendarProps> = ({
  className,
  classNames,
  showOutsideDays = true,
  locale = es,
  weekStartsOn = 1,
  ...props
}) => {
  return (
    <DayPicker
      locale={locale}
      weekStartsOn={weekStartsOn}
      showOutsideDays={showOutsideDays}
      className={cn('p-4 sm:p-5 select-none bg-white text-[#1D1D1F]', className)}
      classNames={{
        months: 'flex flex-col sm:flex-row gap-4',
        month: 'space-y-4 w-full',
        month_caption: 'flex justify-between items-center relative pt-0.5 pb-1 px-1',
        caption_label:
          'font-display text-sm sm:text-base font-bold text-[#1D1D1F] capitalize tracking-tight',
        nav: 'flex items-center gap-1',
        button_previous:
          'h-8 w-8 rounded-full inline-flex items-center justify-center text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] active:scale-95 transition-all cursor-pointer disabled:opacity-30',
        button_next:
          'h-8 w-8 rounded-full inline-flex items-center justify-center text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] active:scale-95 transition-all cursor-pointer disabled:opacity-30',
        month_grid: 'w-full border-collapse',
        weekdays: 'grid grid-cols-7 mb-1.5',
        weekday:
          'text-center font-medium text-[11px] uppercase tracking-wider text-[#86868B] py-1.5',
        weeks: 'space-y-1',
        week: 'grid grid-cols-7 gap-1',
        day: 'flex items-center justify-center p-0 relative',
        day_button:
          'h-9 w-9 sm:h-10 sm:w-10 rounded-full font-mono text-xs sm:text-sm font-medium tabular-nums inline-flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#F5F5F7] hover:text-[#1D1D1F] active:scale-92 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/30',
        selected:
          '[&>button]:bg-[#1D1D1F] [&>button]:text-[#F4B400] [&>button]:font-bold [&>button]:hover:bg-[#1D1D1F] [&>button]:hover:text-[#F4B400] [&>button]:shadow-sm',
        today:
          '[&>button]:bg-[#F5F5F7] [&>button]:font-bold [&>button]:text-[#1D1D1F] [&>button]:ring-1 [&>button]:ring-[#1D1D1F]/20',
        outside: '[&>button]:text-[#86868B]/45 [&>button]:hover:bg-transparent',
        disabled:
          '[&>button]:text-[#86868B]/35 [&>button]:line-through [&>button]:cursor-not-allowed [&>button]:hover:bg-transparent',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === 'left' ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
      }}
      {...props}
    />
  );
};
