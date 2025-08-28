import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDate, generateCalendarDays, isCurrentMonth, isToday, addMonth, subMonth } from '../utils/dateUtils';
import type { ScheduleEvent } from '../types';
import clsx from 'clsx';

interface CalendarProps {
  currentDate: Date;
  events: ScheduleEvent[];
  selectedDates: Date[];
  onDateSelect: (date: Date) => void;
  onDateRangeSelect: (startDate: Date, endDate: Date) => void;
  onMonthChange: (date: Date) => void;
  mode: 'select' | 'view';
}

export const Calendar: React.FC<CalendarProps> = ({
  currentDate,
  events,
  selectedDates,
  onDateSelect,
  onDateRangeSelect,
  onMonthChange,
  mode
}) => {
  const [dragStart, setDragStart] = useState<Date | null>(null);
  const [dragEnd, setDragEnd] = useState<Date | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  const calendarDays = generateCalendarDays(currentDate);
  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];

  const getEventsForDate = (date: Date): ScheduleEvent[] => {
    return events.filter(event => 
      formatDate(event.start, 'yyyy-MM-dd') === formatDate(date, 'yyyy-MM-dd')
    );
  };

  const isDateSelected = (date: Date): boolean => {
    return selectedDates.some(selectedDate => 
      formatDate(selectedDate, 'yyyy-MM-dd') === formatDate(date, 'yyyy-MM-dd')
    );
  };

  const isDateInDragRange = (date: Date): boolean => {
    if (!dragStart || !dragEnd) return false;
    const dateStr = formatDate(date, 'yyyy-MM-dd');
    const startStr = formatDate(dragStart, 'yyyy-MM-dd');
    const endStr = formatDate(dragEnd, 'yyyy-MM-dd');
    return dateStr >= startStr && dateStr <= endStr;
  };

  const handleMouseDown = (date: Date) => {
    if (mode === 'select' && isCurrentMonth(date, currentDate)) {
      setDragStart(date);
      setDragEnd(date);
      setIsDragging(true);
    }
  };

  const handleMouseEnter = (date: Date) => {
    if (isDragging && dragStart && mode === 'select' && isCurrentMonth(date, currentDate)) {
      setDragEnd(date);
    }
  };

  const handleMouseUp = () => {
    if (isDragging && dragStart && dragEnd) {
      const start = new Date(Math.min(dragStart.getTime(), dragEnd.getTime()));
      const end = new Date(Math.max(dragStart.getTime(), dragEnd.getTime()));
      onDateRangeSelect(start, end);
    }
    setIsDragging(false);
    setDragStart(null);
    setDragEnd(null);
  };

  const handlePreviousMonth = () => {
    onMonthChange(subMonth(currentDate));
  };

  const handleNextMonth = () => {
    onMonthChange(addMonth(currentDate));
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handlePreviousMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900">
          {formatDate(currentDate, 'yyyy年M月')}
        </h2>
        <button
          onClick={handleNextMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div 
        ref={calendarRef}
        className="grid grid-cols-7 gap-1"
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {weekDays.map(day => (
          <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
            {day}
          </div>
        ))}
        
        {calendarDays.map((date, index) => {
          const dayEvents = getEventsForDate(date);
          const selected = isDateSelected(date);
          const inDragRange = isDateInDragRange(date);
          
          return (
            <button
              key={index}
              onMouseDown={() => handleMouseDown(date)}
              onMouseEnter={() => handleMouseEnter(date)}
              disabled={mode === 'view'}
              className={clsx(
                'p-2 h-12 text-sm relative transition-all duration-150',
                {
                  'text-gray-400': !isCurrentMonth(date, currentDate),
                  'text-gray-900': isCurrentMonth(date, currentDate),
                  'bg-blue-100 text-blue-900 font-medium': selected,
                  'bg-blue-50 text-blue-800 border border-blue-200': inDragRange && !selected,
                  'hover:bg-gray-100': mode === 'select' && isCurrentMonth(date, currentDate) && !selected && !inDragRange,
                  'cursor-pointer': mode === 'select',
                  'cursor-default': mode === 'view',
                  'scale-105': inDragRange,
                }
              )}
            >
              <span className={clsx({
                'bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center': isToday(date)
              })}>
                {formatDate(date, 'd')}
              </span>
              
              {dayEvents.length > 0 && (
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                  <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                </div>
              )}
            </button>
          );
        })}
      </div>
      
      {mode === 'select' && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800">
            💡 ヒント: 日付をドラッグして複数の日程を一度に選択できます
          </p>
        </div>
      )}
    </div>
  );
};
