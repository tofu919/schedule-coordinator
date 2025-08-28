import React, { useState } from 'react';
import { Calendar } from './Calendar';
import { TimeSelector } from './TimeSelector';
import { SelectedDates } from './SelectedDates';
import type { ScheduleEvent } from '../types';
import { generateId } from '../utils/dateUtils';
import { Send, Copy, Check, Plus, Sparkles } from 'lucide-react';

interface ScheduleCoordinatorProps {
  mode: 'create' | 'respond';
  initialEvents?: ScheduleEvent[];
  requestId?: string;
}

export const ScheduleCoordinator: React.FC<ScheduleCoordinatorProps> = ({
  mode,
  initialEvents = [],
  requestId
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [selectedTimeRange, setSelectedTimeRange] = useState({ start: '', end: '' });
  const [events, setEvents] = useState<ScheduleEvent[]>(initialEvents);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [timeMode, setTimeMode] = useState<'single' | 'range'>('single');

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  const handleDateRangeSelect = (startDate: Date, endDate: Date) => {
    // 日付範囲が選択された場合、各日付にイベントを追加
    const newEvents: ScheduleEvent[] = [];
    const currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
      if (timeMode === 'single' && selectedTime) {
        const [hours, minutes] = selectedTime.split(':').map(Number);
        const startDateTime = new Date(currentDate);
        startDateTime.setHours(hours, minutes, 0, 0);
        
        const endDateTime = new Date(startDateTime);
        endDateTime.setHours(hours + 1, minutes, 0, 0);

        newEvents.push({
          id: generateId(),
          title: title || '予定',
          start: startDateTime,
          end: endDateTime,
          description: description
        });
      } else if (timeMode === 'range' && selectedTimeRange.start && selectedTimeRange.end) {
        const [startHours, startMinutes] = selectedTimeRange.start.split(':').map(Number);
        const [endHours, endMinutes] = selectedTimeRange.end.split(':').map(Number);
        
        const startDateTime = new Date(currentDate);
        startDateTime.setHours(startHours, startMinutes, 0, 0);
        
        const endDateTime = new Date(currentDate);
        endDateTime.setHours(endHours, endMinutes, 0, 0);

        newEvents.push({
          id: generateId(),
          title: title || '予定',
          start: startDateTime,
          end: endDateTime,
          description: description
        });
      }
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    setEvents([...events, ...newEvents]);
    setSelectedDate(null);
    setSelectedTime('10:00');
    setSelectedTimeRange({ start: '', end: '' });
  };

  const handleTimeChange = (time: string) => {
    setSelectedTime(time);
    setTimeMode('single');
  };

  const handleTimeRangeChange = (start: string, end: string) => {
    setSelectedTimeRange({ start, end });
    setTimeMode('range');
  };

  const addEvent = () => {
    if (!selectedDate) return;

    let newEvent: ScheduleEvent;

    if (timeMode === 'single' && selectedTime) {
      const [hours, minutes] = selectedTime.split(':').map(Number);
      const startDate = new Date(selectedDate);
      startDate.setHours(hours, minutes, 0, 0);
      
      const endDate = new Date(startDate);
      endDate.setHours(hours + 1, minutes, 0, 0);

      newEvent = {
        id: generateId(),
        title: title || '予定',
        start: startDate,
        end: endDate,
        description: description
      };
    } else if (timeMode === 'range' && selectedTimeRange.start && selectedTimeRange.end) {
      const [startHours, startMinutes] = selectedTimeRange.start.split(':').map(Number);
      const [endHours, endMinutes] = selectedTimeRange.end.split(':').map(Number);
      
      const startDate = new Date(selectedDate);
      startDate.setHours(startHours, startMinutes, 0, 0);
      
      const endDate = new Date(selectedDate);
      endDate.setHours(endHours, endMinutes, 0, 0);

      newEvent = {
        id: generateId(),
        title: title || '予定',
        start: startDate,
        end: endDate,
        description: description
      };
    } else {
      return;
    }

    setEvents([...events, newEvent]);
    setSelectedDate(null);
    setSelectedTime('10:00');
    setSelectedTimeRange({ start: '', end: '' });
  };

  const removeEvent = (eventId: string) => {
    setEvents(events.filter(event => event.id !== eventId));
  };

  const generateShareUrl = () => {
    const baseUrl = window.location.origin;
    const eventData = encodeURIComponent(JSON.stringify({
      events,
      title,
      description,
      requestId: requestId || generateId()
    }));
    return `${baseUrl}/respond?data=${eventData}`;
  };

  const copyToClipboard = async () => {
    const url = generateShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  const handleSubmit = () => {
    console.log('Submitting schedule:', { events, title, description, message });
    alert('日程調整リクエストが送信されました！');
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-8 h-8 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-900">
            {mode === 'create' ? '日程調整リクエスト作成' : '日程調整回答'}
          </h1>
        </div>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          {mode === 'create' 
            ? 'カレンダーをドラッグして日程を選択し、時間範囲を指定して効率的に日程調整を行いましょう' 
            : '提示された日程から対応可能な日程を選択してください'
          }
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* 左側: カレンダー */}
        <div className="xl:col-span-2">
          <Calendar
            currentDate={currentDate}
            events={events}
            selectedDates={selectedDate ? [selectedDate] : []}
            onDateSelect={handleDateSelect}
            onDateRangeSelect={handleDateRangeSelect}
            onMonthChange={setCurrentDate}
            mode="select"
          />
        </div>

        {/* 右側: フォームと選択された日程 */}
        <div className="space-y-6">
          {mode === 'create' && (
            <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-600" />
                基本情報
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    タイトル
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="例: 打ち合わせ"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    説明
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="予定の詳細を入力してください"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}

          {mode === 'respond' && (
            <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4">メッセージ</h3>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="相手へのメッセージを入力してください（任意）"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          )}

          <TimeSelector
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            selectedTimeRange={selectedTimeRange}
            onTimeChange={handleTimeChange}
            onTimeRangeChange={handleTimeRangeChange}
          />

          <SelectedDates
            events={events}
            onRemoveEvent={removeEvent}
            title={mode === 'create' ? '提案する日程' : '対応可能な日程'}
          />

          {mode === 'create' && (
            <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-purple-600" />
                日程追加
              </h3>
              <button
                onClick={addEvent}
                disabled={!selectedDate}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed bg-purple-600 hover:bg-purple-700"
              >
                選択した日時を追加
              </button>
            </div>
          )}

          {mode === 'create' && events.length > 0 && (
            <div className="card bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4">共有</h3>
              <div className="space-y-3">
                <button
                  onClick={copyToClipboard}
                  className="btn-secondary w-full flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      コピーしました！
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      リンクをコピー
                    </>
                  )}
                </button>
                <button
                  onClick={handleSubmit}
                  className="btn-primary w-full flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700"
                >
                  <Send className="w-4 h-4" />
                  送信
                </button>
              </div>
            </div>
          )}

          {mode === 'respond' && events.length > 0 && (
            <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <button
                onClick={handleSubmit}
                className="btn-primary w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700"
              >
                <Send className="w-4 h-4" />
                回答を送信
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
