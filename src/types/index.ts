export interface ScheduleEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  description?: string;
}

export interface ScheduleRequest {
  id: string;
  title: string;
  description: string;
  proposedDates: ScheduleEvent[];
  status: 'pending' | 'responded' | 'confirmed';
  createdAt: Date;
  updatedAt: Date;
}

export interface ScheduleResponse {
  id: string;
  requestId: string;
  availableDates: ScheduleEvent[];
  unavailableDates: ScheduleEvent[];
  message?: string;
  createdAt: Date;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  events: ScheduleEvent[];
}
