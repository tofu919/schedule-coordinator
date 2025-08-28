import React, { useState, useEffect } from 'react';
import { ScheduleCoordinator } from './components/ScheduleCoordinator';
import type { ScheduleEvent } from './types';
import { Plus, ArrowLeft, Calendar, Clock, Share, Sparkles, Zap } from 'lucide-react';

function App() {
  const [mode, setMode] = useState<'welcome' | 'create' | 'respond'>('welcome');
  const [initialEvents, setInitialEvents] = useState<ScheduleEvent[]>([]);
  const [requestId, setRequestId] = useState<string>('');

  useEffect(() => {
    // URLパラメータからデータを取得
    const urlParams = new URLSearchParams(window.location.search);
    const dataParam = urlParams.get('data');
    
    if (dataParam) {
      try {
        const data = JSON.parse(decodeURIComponent(dataParam));
        setInitialEvents(data.events || []);
        setRequestId(data.requestId || '');
        setMode('respond');
      } catch (error) {
        console.error('Failed to parse URL data:', error);
      }
    }
  }, []);

  const handleCreateNew = () => {
    setMode('create');
  };

  const handleBackToWelcome = () => {
    setMode('welcome');
    setInitialEvents([]);
    setRequestId('');
  };

  if (mode === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-6xl mx-auto p-6">
          <div className="text-center py-16">
            {/* ヘッダー */}
            <div className="mb-12">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    日程調整サービス
                  </h1>
                </div>
              </div>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                ドラッグ&ドロップで直感的に日程を選択。時間範囲指定で効率的な日程調整を実現します
              </p>
              
              {/* 特徴 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
                <div className="flex items-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">ドラッグ&ドロップ</h3>
                    <p className="text-sm text-gray-600">複数日程を一度に選択</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20">
                  <Clock className="w-6 h-6 text-blue-500" />
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">時間範囲指定</h3>
                    <p className="text-sm text-gray-600">9:00-12:00のような範囲選択</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20">
                  <Share className="w-6 h-6 text-green-500" />
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900">簡単共有</h3>
                    <p className="text-sm text-gray-600">リンク一つで日程調整</p>
                  </div>
                </div>
              </div>
            </div>

            {/* メインアクション */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
              <div 
                className="group cursor-pointer"
                onClick={handleCreateNew}
              >
                <div className="card hover:shadow-2xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Plus className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      新しい日程調整を作成
                    </h3>
                    <p className="text-gray-600 mb-4">
                      カレンダーをドラッグして日程を選択し、時間範囲を指定して効率的に日程調整を行いましょう
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium">
                      開始する
                      <ArrowLeft className="w-4 h-4 rotate-180" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="group">
                <div className="card bg-gradient-to-br from-gray-50 to-slate-100 border-gray-200 opacity-75">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-gray-400 to-slate-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <ArrowLeft className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      共有されたリンクから回答
                    </h3>
                    <p className="text-gray-600 mb-4">
                      共有されたリンクから日程調整に回答できます。リンクをクリックして開始してください
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-400 text-white rounded-lg font-medium">
                      リンクが必要
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 使い方 */}
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center justify-center gap-2">
                <Sparkles className="w-8 h-8 text-purple-500" />
                使い方
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg">
                    1
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">日程を選択</h3>
                  <p className="text-gray-600">
                    カレンダーをドラッグして希望する日程と時間範囲を選択
                  </p>
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-purple-500 rounded-full"></div>
                </div>
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg">
                    2
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">リンクを共有</h3>
                  <p className="text-gray-600">
                    生成されたリンクを相手に送信
                  </p>
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-500 rounded-full"></div>
                </div>
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg">
                    3
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">回答を受信</h3>
                  <p className="text-gray-600">
                    相手からの回答を確認して調整完了
                  </p>
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {mode !== 'welcome' && (
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <button
              onClick={handleBackToWelcome}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              ホームに戻る
            </button>
          </div>
        </div>
      )}
      
      <ScheduleCoordinator
        mode={mode as 'create' | 'respond'}
        initialEvents={initialEvents}
        requestId={requestId}
      />
    </div>
  );
}

export default App;
