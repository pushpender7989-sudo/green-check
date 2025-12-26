
import React from 'react';
import { ContentItem, AuthenticityLevel } from '../types';
import { ShieldIcon } from './ShieldIcon';

interface AnalysisReportProps {
  item: ContentItem;
  onClose: () => void;
}

export const AnalysisReport: React.FC<AnalysisReportProps> = ({ item, onClose }) => {
  if (!item.verification) return null;

  const { level, confidence, reasoning, sourceUrls, summary, aiGeneratedProb } = item.verification;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ShieldIcon level={level} size="md" />
            <div>
              <h2 className="text-xl font-bold text-slate-800">Verification Report</h2>
              <p className="text-sm text-slate-500">Analysis complete</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-slate-900 uppercase tracking-wider text-xs">Authenticity Score</h3>
              <span className={`px-2 py-1 rounded text-xs font-bold ${
                level === AuthenticityLevel.VERIFIED ? 'bg-emerald-100 text-emerald-700' : 
                level === AuthenticityLevel.MISLEADING ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {level}
              </span>
            </div>
            <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  level === AuthenticityLevel.VERIFIED ? 'bg-emerald-500' : 
                  level === AuthenticityLevel.MISLEADING ? 'bg-rose-500' : 'bg-amber-500'
                }`}
                style={{ width: `${confidence * 100}%` }}
              ></div>
            </div>
            <p className="text-right text-[10px] text-slate-400 mt-1 font-medium">{Math.round(confidence * 100)}% Confidence Rate</p>
          </section>

          <section className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm mb-2">AI Generation Probability</h3>
            <div className="flex items-center space-x-4">
              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500"
                  style={{ width: `${aiGeneratedProb * 100}%` }}
                ></div>
              </div>
              <span className="text-sm font-bold text-slate-700">{(aiGeneratedProb * 100).toFixed(1)}%</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Our model detects digital artifacts, patterns, and metadata typical of generative AI.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-slate-900 text-sm mb-3">Executive Summary</h3>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line bg-white border border-slate-100 p-4 rounded-lg shadow-sm italic">
              "{summary}"
            </p>
          </section>

          <section>
            <h3 className="font-bold text-slate-900 text-sm mb-3">Analysis Reasoning</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {reasoning}
            </p>
          </section>

          {sourceUrls.length > 0 && (
            <section>
              <h3 className="font-bold text-slate-900 text-sm mb-3">Referenced Sources</h3>
              <div className="space-y-2">
                {sourceUrls.map((url, i) => (
                  <a 
                    key={i} 
                    href={url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center p-3 border border-slate-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
                  >
                    <div className="flex-1 truncate">
                      <p className="text-xs font-semibold text-slate-800 truncate">{url}</p>
                      <p className="text-[10px] text-slate-400">Trusted Fact-Check Database</p>
                    </div>
                    <svg className="w-4 h-4 text-slate-300 group-hover:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100">
          <button 
            onClick={onClose}
            className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200"
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};
