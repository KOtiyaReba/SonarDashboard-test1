import React from 'react';

const QualityGate = ({ status, checkedAt }) => {
    const isOk = status === 'OK';
    const isError = status === 'ERROR';

    return (
        <div className="col-span-full bg-white rounded-2xl border border-slate-100 p-8 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Quality Gate Status</h3>
                <div className="flex items-center gap-6">
                    <div className={`text-5xl font-black tracking-tight ${
                        isOk ? 'text-emerald-500' : isError ? 'text-rose-500' : 'text-slate-300'
                    }`}>
                        {status || '--'}
                    </div>
                    {status && (
                        <div className={`px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 ${
                            isOk ? 'bg-emerald-50 text-emerald-600' : isError ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'
                        }`}>
                            <div className={`w-2 h-2 rounded-full animate-pulse ${isOk ? 'bg-emerald-500' : isError ? 'bg-rose-500' : 'bg-slate-400'}`} />
                            {isOk ? 'Passing' : isError ? 'Failing' : 'Unknown'}
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                    Checked on: <span className="font-medium text-slate-600">{checkedAt || '--'}</span>
                </div>
            </div>
            
            <div className="hidden md:block">
                <div className={`p-6 rounded-2xl ${isOk ? 'bg-emerald-50 text-emerald-500' : 'bg-slate-50 text-slate-300'}`}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        {isOk && <polyline points="9 11 12 14 22 4" className="stroke-emerald-500" />}
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default QualityGate;
