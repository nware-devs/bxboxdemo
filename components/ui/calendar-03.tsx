import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar-03-utils/calendar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

export interface AppointmentSlotOption {
  id: string;
  time: string;
  title: string;
  subtitle?: string;
}

interface CalendarThreeProps {
  selectedDate?: Date;
  onSelectDate?: (date: Date | undefined) => void;
  slots?: AppointmentSlotOption[];
  selectedSlotId?: string | null;
  onSelectSlot?: (slot: AppointmentSlotOption) => void;
  disabledDate?: (date: Date) => boolean;
  headerTitle?: string;
  headerSubtitle?: string;
  emptyMessage?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  className?: string;
}

const DEFAULT_SLOTS: AppointmentSlotOption[] = [
  '07:00',
  '08:00',
  '17:30',
  '18:30',
  '19:30',
  '20:00',
].map((time) => ({
  id: time,
  time: `${time} hrs`,
  title: 'Box Grupal',
  subtitle: 'Todos los niveles',
}));

export const CalendarThree: React.FC<CalendarThreeProps> = ({
  selectedDate,
  onSelectDate,
  slots,
  selectedSlotId,
  onSelectSlot,
  disabledDate,
  headerTitle = 'Horarios disponibles',
  headerSubtitle,
  emptyMessage = 'No hay bloques disponibles para esta fecha.',
  emptyActionLabel,
  onEmptyAction,
  className,
}) => {
  const [internalDate, setInternalDate] = useState<Date | undefined>(new Date());
  const [internalSlotId, setInternalSlotId] = useState<string | null>(null);

  const activeDate = selectedDate !== undefined ? selectedDate : internalDate;
  const handleDateChange = onSelectDate || setInternalDate;
  const activeSlots = slots ?? DEFAULT_SLOTS;
  const activeSlotId = selectedSlotId !== undefined ? selectedSlotId : internalSlotId;

  const handleSelectSlot = (slot: AppointmentSlotOption) => {
    if (onSelectSlot) {
      onSelectSlot(slot);
    } else {
      setInternalSlotId(slot.id);
    }
  };

  return (
    <div
      className={cn(
        'flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-black/[0.08] overflow-hidden rounded-[20px] border border-black/[0.08] bg-white shadow-[0_12px_34px_rgba(0,0,0,0.05)]',
        className
      )}
    >
      <div className="flex justify-center bg-white p-1 sm:p-2">
        <Calendar
          mode="single"
          selected={activeDate}
          onSelect={handleDateChange}
          disabled={disabledDate}
        />
      </div>

      <div className="relative w-full md:w-[300px] lg:w-[330px] min-h-[290px] md:min-h-[348px] bg-[#FBFBFD] flex flex-col">
        <div className="px-5 pt-4 pb-3 border-b border-black/[0.06]">
          <p className="font-display text-sm font-bold text-[#1D1D1F] capitalize">
            {headerTitle}
          </p>
          {headerSubtitle && (
            <p className="text-xs text-[#6E6E73] mt-0.5">{headerSubtitle}</p>
          )}
        </div>

        <ScrollArea className="flex-1 max-h-[300px] md:max-h-none">
          <div className="p-4 space-y-2">
            {activeSlots.length === 0 ? (
              <div className="py-10 px-3 text-center space-y-3">
                <p className="text-xs text-[#6E6E73] leading-relaxed">{emptyMessage}</p>
                {emptyActionLabel && onEmptyAction && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={onEmptyAction}
                  >
                    {emptyActionLabel}
                  </Button>
                )}
              </div>
            ) : (
              activeSlots.map((slot) => {
                const isSelected = activeSlotId === slot.id;
                return (
                  <Button
                    key={slot.id}
                    type="button"
                    onClick={() => handleSelectSlot(slot)}
                    variant={isSelected ? 'default' : 'outline'}
                    className={cn(
                      'w-full h-auto py-2.5 px-3.5 justify-between text-left rounded-[12px] apple-list-in',
                      isSelected
                        ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] shadow-sm'
                        : 'bg-white border-black/[0.08] hover:bg-[#F5F5F7]'
                    )}
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xs sm:text-sm font-bold truncate">
                        {slot.title}
                      </p>
                      {slot.subtitle && (
                        <p
                          className={cn(
                            'text-[11px] truncate mt-0.5 font-normal',
                            isSelected ? 'text-white/75' : 'text-[#6E6E73]'
                          )}
                        >
                          {slot.subtitle}
                        </p>
                      )}
                    </div>
                    <span
                      className={cn(
                        'font-mono text-xs font-semibold tabular-nums shrink-0 pl-2',
                        isSelected ? 'text-[#F4B400]' : 'text-[#1D1D1F]'
                      )}
                    >
                      {slot.time}
                    </span>
                  </Button>
                );
              })
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default CalendarThree;
