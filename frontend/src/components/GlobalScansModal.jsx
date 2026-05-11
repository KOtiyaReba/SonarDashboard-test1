import React, { useState, useEffect } from 'react';

const GlobalScansModal = ({ isOpen, onClose }) => {
    const [scans, setScans] = useState([]);
    const [loading, setLoading] = useState(false);
    const [dates, setDates] = useState({ start: '', end: '' });

    useEffect(() => {
        if (isOpen) {
            fetchScans();
        }
    }, [isOpen]);

    const fetchScans = () => {
        setLoading(true);
        let url = '/api/all_scans';
        const params = [];
        if (dates.start) params.push(`start=${dates.start}`);
        if (dates.end) params.push(`end=${dates.end}`);
        if (params.length) url += `?${params.join('&')}`;

        fetch(url)
            .then(res => res.json())
            .then(data => {
                setScans(data.scans || []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200"
                onClick={e => e.stopPropagation()}
            >
                <div className="px-8 py-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
                    <h2 className="text-xl font-bold text-slate-800">Global Scan History</h2>
                    
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                            <input 
                                type="date" 
                                className="px-3 py-1.5 text-xs font-semibold text-slate-600 focus:outline-none"
                                value={dates.start} 
                                onChange={e => setDates({...dates, start: e.target.value})} 
                            />
                            <span className="text-[10px] font-black text-slate-300 uppercase px-1">to</span>
                            <input 
                                type="date" 
                                className="px-3 py-1.5 text-xs font-semibold text-slate-600 focus:outline-none"
                                value={dates.end} 
                                onChange={e => setDates({...dates, end: e.target.value})} 
                            />
                        </div>
                        <button 
                            onClick={fetchScans} 
                            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-md shadow-indigo-200 active:scale-95"
                        >
                            Filter
                        </button>
                        <button 
                            className="p-2 ml-2 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition-colors" 
                            onClick={onClose}
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-hidden flex flex-col p-8 bg-white">
                    <div className="flex-1 overflow-y-auto border border-slate-100 rounded-2xl custom-scrollbar shadow-inner">
                        <table className="w-full text-left border-collapse">
                            <thead className="sticky top-0 z-20 bg-slate-50 border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Project Name</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Issues</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Coverage</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Scan Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="py-20 text-center">
                                            <div className="w-8 h-8 border-2 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mx-auto mb-3"></div>
                                            <span className="text-sm font-semibold text-slate-400">Loading history...</span>
                                        </td>
                                    </tr>
                                ) : scans.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="py-20 text-center">
                                            <div className="text-slate-300 mb-2 font-black text-4xl">!</div>
                                            <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider">No scans found in this range.</span>
                                        </td>
                                    </tr>
                                ) : (
                                    scans.map((scan, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                                            <td className="px-6 py-4 font-bold text-slate-700 text-sm group-hover:text-indigo-600 transition-colors">
                                                {scan.project_name}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-2.5 py-1 rounded-lg text-sm font-black ${
                                                    scan.total_issues > 10 ? 'bg-rose-50 text-rose-600' : 
                                                    scan.total_issues > 0 ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                                                }`}>
                                                    {scan.total_issues}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <div className="flex flex-col items-center">
                                                    <span className="text-sm font-bold text-slate-700">{parseFloat(scan.code_coverage).toFixed(1)}%</span>
                                                    <div className="w-16 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                                                        <div 
                                                            className="h-full bg-emerald-500 rounded-full" 
                                                            style={{width: `${scan.code_coverage}%`}}
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right text-xs font-medium text-slate-400">
                                                {new Date(scan.scan_date).toLocaleDateString()} • {new Date(scan.scan_date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GlobalScansModal;
