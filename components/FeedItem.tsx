
import React from 'react';
import { ContentItem, AuthenticityLevel } from '../types';
import { ShieldIcon } from './ShieldIcon';

interface FeedItemProps {
  item: ContentItem;
  onAnalyze: (id: string) => void;
  onViewDetails: (item: ContentItem) => void;
}

export const FeedItem: React.FC<FeedItemProps> = ({ item, onAnalyze, onViewDetails }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group relative">
      {/* Visual Shield Indicator Overlay */}
      <div className="absolute top-4 right-4 z-10">
        {item.isAnalyzing ? (
          <div className="w-8 h-8 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
        ) : item.verification ? (
          <button 
            onClick={() => onViewDetails(item)}
            className="transform transition-transform hover:scale-110 active:scale-95"
          >
            <ShieldIcon level={item.verification.level} size="sm" />
          </button>
        ) : (
          <button 
            onClick={() => onAnalyze(item.id)}
            className="bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-indigo-100 transition-colors opacity-0 group-hover:opacity-100"
          >
            Verify Content
          </button>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-center space-x-3 mb-4">
          <img src={item.avatar} alt={item.author} className="w-10 h-10 rounded-full object-cover border border-slate-100" />
          <div>
            <h4 className="font-bold text-slate-800 text-sm leading-none">{item.author}</h4>
            <p className="text-xs text-slate-400 mt-1">{item.timestamp}</p>
          </div>
        </div>

        <div className="space-y-4">
          {item.type === 'text' && (
            <p className="text-slate-700 text-[15px] leading-relaxed">
              {item.content}
            </p>
          )}

          {item.type === 'image' && (
            <div className="rounded-lg overflow-hidden border border-slate-100">
              <img src={item.content} alt="Post content" className="w-full aspect-video object-cover" />
            </div>
          )}

          {item.type === 'link' && (
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
              <div className="truncate text-indigo-600 text-sm font-medium">{item.content}</div>
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
          )}
        </div>

        {item.verification && (
          <div className={`mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs`}>
            <span className={`font-semibold ${
              item.verification.level === AuthenticityLevel.VERIFIED ? 'text-emerald-600' : 
              item.verification.level === AuthenticityLevel.MISLEADING ? 'text-rose-600' : 'text-amber-600'
            }`}>
              {item.verification.level} • {Math.round(item.verification.confidence * 100)}% Confidence
            </span>
            <button 
              onClick={() => onViewDetails(item)}
              className="text-slate-400 hover:text-indigo-600 font-medium transition-colors"
            >
              Read Report →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
