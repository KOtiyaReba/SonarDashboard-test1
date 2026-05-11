import React, { useState } from 'react';

const Sidebar = ({ groupedProjects, onSelectProject, activeProjectKey }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedUsers, setExpandedUsers] = useState({});

    const toggleUser = (userId) => {
        setExpandedUsers(prev => ({
            ...prev,
            [userId]: !prev[userId]
        }));
    };

    const filteredProjects = Object.entries(groupedProjects).reduce((acc, [userId, projects]) => {
        const filtered = projects.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
            userId.toLowerCase().includes(searchQuery.toLowerCase())
        );
        if (filtered.length > 0) {
            acc[userId] = filtered;
        }
        return acc;
    }, {});

    return (
        <div className="w-80 h-screen bg-white border-r border-slate-200 flex flex-col flex-shrink-0 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-slate-100">
                <div 
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => window.location.reload()}
                >
                    <div className="p-2 bg-indigo-600 rounded-lg text-white group-hover:bg-indigo-700 transition-colors">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                            <polyline points="3.29 7 12 12 20.71 7" />
                            <line x1="12" y1="22" x2="12" y2="12" />
                        </svg>
                    </div>
                    <h1 className="font-bold text-slate-800 tracking-tight leading-tight">
                        ICTAK <br/> <span className="text-indigo-600">Sonar Dashboard</span>
                    </h1>
                </div>

                {/* Search */}
                <div className="mt-6 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-4 w-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    </div>
                    <input 
                        type="text" 
                        placeholder="Search user or project..." 
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar">
                {Object.entries(filteredProjects).map(([userId, projs]) => {
                    const isExpanded = expandedUsers[userId] || searchQuery;
                    return (
                        <div key={userId} className="mb-2">
                            <button 
                                onClick={() => toggleUser(userId)}
                                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors group"
                            >
                                <svg 
                                    className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                >
                                    <polyline points="9 18 15 12 9 6" />
                                </svg>
                                <span className="flex-1 text-left font-medium text-slate-700 text-sm">{userId}</span>
                                <span className="text-xs font-semibold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                                    {projs.length}
                                </span>
                            </button>

                            {isExpanded && (
                                <div className="mt-1 ml-4 space-y-1">
                                    {projs.map(p => {
                                        const isActive = activeProjectKey === p.key;
                                        return (
                                            <button 
                                                key={p.key} 
                                                className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                                                    isActive 
                                                    ? 'bg-indigo-50 text-indigo-700 font-medium' 
                                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                                                }`}
                                                onClick={() => onSelectProject(p)}
                                            >
                                                <div className="text-xs truncate">{p.name}</div>
                                                <div className={`text-[10px] opacity-70 truncate ${isActive ? 'text-indigo-500' : ''}`}>
                                                    {p.key}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}

                {Object.keys(filteredProjects).length === 0 && (
                    <div className="py-12 text-center">
                        <p className="text-sm text-slate-400">No projects found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sidebar;
