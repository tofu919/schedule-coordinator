import React, { useState } from 'react';
import { Clock, Calendar } from 'lucide-react';

interface TimeSelectorProps {
  selectedDate: Date | null;
  selectedTime: string;
  selectedTimeRange: { start: string; end: string };
  onTimeChange: (time: string) => void;
  onTimeRangeChange: (start: string, end: string) => void;
  disabled?: boolean;
}

export const TimeSelector: React.FC<TimeSelectorProps> = ({
  selectedDate,
  selectedTime,
  selectedTimeRange,
  onTimeChange,
  onTimeRangeChange,
  disabled = false
}) => {
  const [mode, setMode] = useState<'single' | 'range'>('single');

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
    '18:00', '18:30', '19:00', '19:30', '20:00', '20:30'
  ];

  const timeRanges = [
    { label: '午前 (9:00-12:00)', start: '09:00', end: '12:00' },
    { label: '午後 (13:00-17:00)', start: '13:00', end: '17:00' },
    { label: '夕方 (17:00-20:00)', start: '17:00', end: '20:00' },
    { label: '終日 (9:00-20:00)', start: '09:00', end: '20:00' },
  ];

  if (!selectedDate) {
    return (
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-gray-500" />
          <h3 className="text-lg font-medium text-gray-900">時間選択</h3>
        </div>
        <p className="text-gray-500">まず日付を選択してください</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-gray-500" />
        <h3 className="text-lg font-medium text-gray-900">時間選択</h3>
      </div>

      {/* モード切り替え */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMode('single')}
          className={`px-3 py-1 text-sm rounded-lg transition-colors ${
            mode === 'single'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          単一時間
        </button>
        <button
          onClick={() => setMode('range')}
          className={`px-3 py-1 text-sm rounded-lg transition-colors ${
            mode === 'range'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          時間範囲
        </button>
      </div>

      {mode === 'single' ? (
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">時間を選択</h4>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map(time => (
              <button
                key={time}
                onClick={() => onTimeChange(time)}
                disabled={disabled}
                className={`
                  p-2 text-sm rounded-lg border transition-colors
                  ${selectedTime === time 
                    ? 'bg-blue-600 text-white border-blue-600' 
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300 hover:bg-blue-50'
                  }
                  ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">時間範囲を選択</h4>
          <div className="space-y-2">
            {timeRanges.map(range => (
              <button
                key={range.start}
                onClick={() => onTimeRangeChange(range.start, range.end)}
                disabled={disabled}
                className={`
                  w-full p-3 text-left rounded-lg border transition-colors
                  ${selectedTimeRange.start === range.start && selectedTimeRange.end === range.end
                    ? 'bg-blue-600 text-white border-blue-600' 
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300 hover:bg-blue-50'
                  }
                  ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">{range.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 選択された時間の表示 */}
      {mode === 'single' && selectedTime && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            選択された時間: <span className="font-medium">{selectedTime}</span>
          </p>
        </div>
      )}

      {mode === 'range' && selectedTimeRange.start && selectedTimeRange.end && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            選択された時間範囲: <span className="font-medium">{selectedTimeRange.start} - {selectedTimeRange.end}</span>
          </p>
        </div>
      )}
    </div>
  );
};
