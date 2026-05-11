import React from 'react';

const IssueModal = ({ isOpen, onClose, projectName, issues }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-3xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200"
                onClick={e => e.stopPropagation()}
            >
                <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Issues for {projectName}</h2>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">
                            {issues?.length || 0} Issues found
                        </p>
                    </div>
                    <button 
                        className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors" 
                        onClick={onClose}
                    >
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-white">
                    {issues && issues.length > 0 ? (
                        <div className="space-y-4">
                            {issues.map((issue, idx) => (
                                <div key={idx} className="p-5 border border-slate-100 rounded-2xl hover:border-indigo-100 hover:bg-indigo-50/20 transition-all group">
                                    <div className="flex flex-wrap items-center gap-3 mb-3">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-black tracking-widest uppercase shadow-sm ${
                                            issue.severity === 'BLOCKER' ? 'bg-rose-600 text-white' :
                                            issue.severity === 'CRITICAL' ? 'bg-rose-500 text-white' :
                                            issue.severity === 'MAJOR' ? 'bg-amber-500 text-white' :
                                            'bg-slate-500 text-white'
                                        }`}>
                                            {issue.severity}
                                        </span>
                                        <span className="text-xs font-mono text-slate-400 font-medium">{issue.issue_key}</span>
                                        <span className="ml-auto text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-tight">
                                            {issue.type?.replace('_', ' ')}
                                        </span>
                                    </div>
                                    <p className="text-slate-800 font-semibold mb-3 leading-snug group-hover:text-indigo-900 transition-colors">
                                        {issue.message}
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-[11px]">
                                        <div className="flex items-center gap-1.5 text-slate-400">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>
                                            <span className="truncate max-w-[250px]">{issue.component}</span>
                                            {issue.line && <span className="font-bold text-slate-500">• Line {issue.line}</span>}
                                        </div>
                                        <div className="flex items-center gap-3 sm:justify-end text-slate-400">
                                            <span>Status: <span className="text-slate-600 font-bold">{issue.status || 'N/A'}</span></span>
                                            <span>Category: <span className="text-slate-600 font-bold">{issue.category || 'N/A'}</span></span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-20 text-center flex flex-col items-center">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-8 h-8 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                            </div>
                            <h3 className="text-slate-800 font-bold">No issues found</h3>
                            <p className="text-slate-400 text-sm">This project looks clean!</p>
                        </div>
                    )}
                </div>
                
                <div className="px-8 py-4 border-t border-slate-50 bg-slate-50/30 text-right">
                    <button 
                        onClick={onClose}
                        className="px-6 py-2 bg-white border border-slate-200 text-slate-600 font-bold text-sm rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default IssueModal;
