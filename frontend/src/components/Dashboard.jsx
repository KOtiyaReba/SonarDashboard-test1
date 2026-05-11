import React from 'react';
import QualityGate from './QualityGate';

const Dashboard = ({ projectData, loading, onShowIssues, onShowHistory, onShowGlobalScans }) => {
    if (!projectData && !loading) {
        return (
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="h-20 flex items-center justify-between px-8 bg-white border-b border-slate-100">
                    <h2 className="text-xl font-bold text-slate-800">Select a Project</h2>
                    <button 
                        onClick={onShowGlobalScans}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-all flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20"/></svg>
                        Global Scan History
                    </button>
                </header>
                <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50/50">
                    <div className="max-w-md text-center space-y-6">
                        <div className="w-24 h-24 bg-white rounded-3xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto">
                            <svg className="w-12 h-12 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" />
                                <polyline points="14 2 14 8 20 8" />
                                <path d="M2 15h10" /><path d="M9 18l3-3-3-3" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800">Welcome to Sonar Dashboard</h3>
                        <p className="text-slate-500 leading-relaxed">
                            Select a project from the sidebar to view detailed quality metrics, 
                            security insights, and historical scan trends.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex-1 flex flex-col h-screen overflow-hidden bg-white">
                <div className="flex-1 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-6"></div>
                    <h3 className="text-lg font-semibold text-slate-700 animate-pulse">Fetching latest metrics...</h3>
                </div>
            </div>
        );
    }

    const { metrics, quality, ratings, project_key, issues } = projectData;

    return (
        <div className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-50/50">
            <header className="h-20 flex items-center justify-between px-8 bg-white border-b border-slate-100 sticky top-0 z-10">
                <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-indigo-50 rounded-xl">
                        <svg className="w-6 h-6 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 leading-tight">
                            {projectData.projectName || project_key}
                        </h2>
                        <span className="text-xs font-medium text-slate-400 font-mono tracking-wider uppercase">
                            {project_key}
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={onShowGlobalScans}
                        className="px-4 py-2 text-slate-600 hover:text-indigo-600 font-semibold text-sm transition-colors"
                    >
                        Global History
                    </button>
                    <button 
                        onClick={() => onShowHistory(project_key)}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-all flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>
                        </svg>
                        Scan History
                    </button>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Quality Gate */}
                    <QualityGate status={quality.status} checkedAt={quality.checked_at} />

                    {/* Issues Overview */}
                    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-rose-50 rounded-lg text-rose-500">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                                    </svg>
                                </div>
                                <h3 className="font-bold text-slate-800">Issues Overview</h3>
                            </div>
                            <button 
                                onClick={() => onShowIssues('all')}
                                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 uppercase tracking-wider"
                            >
                                View All
                            </button>
                        </div>

                        <div className="flex items-end justify-between mb-8">
                            <div>
                                <div className="text-4xl font-black text-slate-800 tracking-tight">{issues.length}</div>
                                <div className="text-sm font-semibold text-slate-400">Total Found</div>
                            </div>
                            <div className="text-right">
                                <div className="flex gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                    <span className="text-rose-500">B {issues.filter(i => i.type === 'BUG').length}</span>
                                    <span>/</span>
                                    <span className="text-amber-500">V {issues.filter(i => i.type === 'VULNERABILITY').length}</span>
                                    <span>/</span>
                                    <span className="text-blue-500">C {issues.filter(i => i.type === 'CODE_SMELL').length}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 flex-1">
                            <MetricItem 
                                label="Bugs" 
                                value={metrics.bugs} 
                                rating={ratings.reliability} 
                                color="rose"
                                onClick={() => onShowIssues('BUG')} 
                            />
                            <MetricItem 
                                label="Vulnerabilities" 
                                value={metrics.vulnerabilities} 
                                rating={ratings.security} 
                                color="amber"
                                onClick={() => onShowIssues('VULNERABILITY')} 
                            />
                            <MetricItem 
                                label="Code Smells" 
                                value={metrics.code_smells} 
                                rating={ratings.maintainability} 
                                color="blue"
                                onClick={() => onShowIssues('CODE_SMELL')} 
                            />
                        </div>

                        <div className="mt-8 grid grid-cols-3 gap-2 pt-6 border-t border-slate-50">
                            <SeverityBox label="Blocker" count={issues.filter(i => i.severity === 'BLOCKER').length} onClick={() => onShowIssues('all', 'BLOCKER')} />
                            <SeverityBox label="Critical" count={issues.filter(i => i.severity === 'CRITICAL').length} onClick={() => onShowIssues('all', 'CRITICAL')} />
                            <SeverityBox label="Major" count={issues.filter(i => i.severity === 'MAJOR').length} onClick={() => onShowIssues('all', 'MAJOR')} />
                        </div>
                    </div>

                    {/* Code Analysis */}
                    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>
                                </svg>
                            </div>
                            <h3 className="font-bold text-slate-800">Code Analysis</h3>
                        </div>

                        <div className="space-y-8">
                            <DisplayBox label="Code Coverage" value={metrics.coverage} unit="%" color="emerald" />
                            <DisplayBox label="Duplicated Lines" value={metrics.duplicated_lines_density} unit="%" color="slate" />
                            
                            <div className="grid grid-cols-2 gap-4 pt-4">
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <div className="text-2xl font-black text-slate-800 tracking-tight">{metrics.ncloc}</div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Lines of Code</div>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <div className="text-2xl font-black text-slate-800 tracking-tight">{metrics.complexity}</div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Complexity</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Issues */}
                    {issues.length > 0 && (
                        <div className="col-span-full bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                            <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                                        </svg>
                                    </div>
                                    <h3 className="font-bold text-slate-800">Recent Issues Preview</h3>
                                </div>
                            </div>
                            <div className="divide-y divide-slate-50">
                                {issues.slice(0, 5).map((issue, idx) => (
                                    <div key={idx} className="p-6 hover:bg-slate-50 transition-colors group">
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex items-center gap-3">
                                                <span className={`px-2 py-0.5 rounded text-[10px] font-black tracking-widest uppercase shadow-sm ${
                                                    issue.severity === 'BLOCKER' ? 'bg-rose-600 text-white' :
                                                    issue.severity === 'CRITICAL' ? 'bg-rose-500 text-white' :
                                                    issue.severity === 'MAJOR' ? 'bg-amber-500 text-white' :
                                                    'bg-slate-500 text-white'
                                                }`}>
                                                    {issue.severity}
                                                </span>
                                                <span className="text-xs font-mono text-slate-400">{issue.issue_key}</span>
                                            </div>
                                            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">{issue.type}</span>
                                        </div>
                                        <p className="text-slate-700 font-medium text-sm line-clamp-2 mb-2 group-hover:text-indigo-900 transition-colors">
                                            {issue.message}
                                        </p>
                                        <div className="text-[11px] text-slate-400 truncate flex items-center gap-1.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>
                                            {issue.component} {issue.line ? ` • Line ${issue.line}` : ''}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const MetricItem = ({ label, value, rating, color, onClick }) => (
    <div 
        onClick={onClick}
        className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all cursor-pointer group"
    >
        <div className="flex flex-col">
            <span className="text-lg font-black text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">{value || 0}</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xl shadow-sm ${
            rating === 'A' ? 'bg-emerald-500 text-white' :
            rating === 'B' ? 'bg-emerald-400 text-white' :
            rating === 'C' ? 'bg-amber-400 text-white' :
            rating === 'D' ? 'bg-rose-400 text-white' :
            rating === 'E' ? 'bg-rose-600 text-white' :
            'bg-slate-100 text-slate-300'
        }`}>
            {rating || '-'}
        </div>
    </div>
);

const DisplayBox = ({ label, value, unit, color }) => (
    <div>
        <div className="flex items-baseline gap-1">
            <span className={`text-4xl font-black tracking-tighter text-${color}-600`}>{value || 0}</span>
            <span className="text-sm font-bold text-slate-400">{unit}</span>
        </div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{label}</div>
    </div>
);

const SeverityBox = ({ label, count, onClick }) => (
    <div 
        onClick={onClick}
        className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center hover:bg-white hover:border-indigo-100 hover:shadow-sm transition-all cursor-pointer group"
    >
        <div className="text-xl font-black text-slate-800 group-hover:text-indigo-600 transition-colors">{count}</div>
        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">{label}</div>
    </div>
);

export default Dashboard;
