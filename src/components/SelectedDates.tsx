import React from 'react';
import { X, Calendar as CalendarIcon } from 'lucide-react';
import type { ScheduleEvent } from '../types';
import { formatDateTime } from '../utils/dateUtils';

interface SelectedDatesProps {
  events: ScheduleEvent[];
  onRemoveEvent: (eventId: string) => void;
  title?: string;
}

export const SelectedDates: React.FC<SelectedDatesProps> = ({
  events,
  onRemoveEvent,
  title = "選択された日程"
}) => {
  if (events.length === 0) {
    return (
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <CalendarIcon className="w-5 h-5 text-gray-500" />
          <h3 className="text-lg font-medium text-gray-900">{title}</h3>
        </div>
        <p className="text-gray-500">まだ日程が選択されていません</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <CalendarIcon className="w-5 h-5 text-gray-500" />
        <h3 className="text-lg font-medium text-gray-900">{title}</h3>
        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
          {events.length}件
        </span>
      </div>
      
      <div className="space-y-2">
        {events.map(event => (
          <div
            key={event.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div>
                <p className="font-medium text-gray-900">{event.title}</p>
                <p className="text-sm text-gray-600">
                  {formatDateTime(event.start)} - {formatDateTime(event.end)}
                </p>
                {event.description && (
                  <p className="text-sm text-gray-500 mt-1">{event.description}</p>
                )}
              </div>
            </div>
            
            <button
              onClick={() => onRemoveEvent(event.id)}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
