
import React from 'react';

interface AIAdvisorPageProps {
  aiIntent: string;
  setAiIntent: (val: string) => void;
  onConsult: () => void;
  aiResponse: string | null;
  isLoading: boolean;
}

const AIAdvisorPage: React.FC<AIAdvisorPageProps> = ({ 
  aiIntent, setAiIntent, onConsult, aiResponse, isLoading 
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-fade-in">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-800 p-12 rounded-[40px] text-white shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
        <div className="relative z-10">
          <h3 className="text-3xl font-black mb-6">Cố vấn Tài chính AI</h3>
          <p className="text-blue-100 mb-10 text-lg leading-relaxed max-w-2xl">
            Tôi sử dụng công nghệ Gemini để phân tích dữ liệu thực tế của bạn và đưa ra lời khuyên chi tiêu tối ưu nhất.
          </p>
          <div className="relative">
            <textarea
              value={aiIntent}
              onChange={(e) => setAiIntent(e.target.value)}
              placeholder="Tôi muốn mua xe máy 40 triệu, liệu tài chính của tôi có đủ ổn định không?"
              className="w-full bg-white/10 text-white placeholder-blue-200/50 p-8 rounded-3xl h-40 focus:ring-4 focus:ring-white/20 outline-none border border-white/20 resize-none text-lg backdrop-blur-md"
            />
            <button 
              onClick={onConsult} 
              disabled={isLoading || !aiIntent.trim()} 
              className="absolute bottom-6 right-6 bg-white text-blue-700 font-black py-3 px-8 rounded-2xl shadow-xl hover:bg-blue-50 transition-all disabled:opacity-50 disabled:scale-95 active:scale-95"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin h-5 w-5 border-2 border-blue-700 border-t-transparent rounded-full"></div>
                  <span>Đang phân tích...</span>
                </div>
              ) : 'Phân tích tài chính'}
            </button>
          </div>
        </div>
      </div>

      {aiResponse && (
        <div className="bg-white dark:bg-gray-900 p-10 rounded-[40px] shadow-sm border border-gray-100 dark:border-gray-800 animate-slide-up transition-colors">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-2xl text-blue-600 dark:text-blue-400 font-black text-xs uppercase tracking-widest">Lời khuyên của Gemini</div>
          </div>
          <div className="prose prose-blue dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-loose text-lg font-medium italic">
            {aiResponse}
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(AIAdvisorPage);
