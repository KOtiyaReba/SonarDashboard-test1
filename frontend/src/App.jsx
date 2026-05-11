import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import IssueModal from './components/IssueModal';
import GlobalScansModal from './components/GlobalScansModal';

function App() {
    const [groupedProjects, setGroupedProjects] = useState({});
    const [activeProject, setActiveProject] = useState(null);
    const [projectData, setProjectData] = useState(null);
    const [loading, setLoading] = useState(false);
    
    const [issueModal, setIssueModal] = useState({ isOpen: false, type: 'all', severity: null, filteredIssues: [] });
    const [isGlobalModalOpen, setIsGlobalModalOpen] = useState(false);

    // Initial fetch for sidebar
    useEffect(() => {
        fetch('/api/projects')
            .then(res => res.json())
            .then(data => {
                setGroupedProjects(data.grouped_projects || {});
            })
            .catch(err => console.error('Error fetching projects:', err));
    }, []);

    const handleSelectProject = (project) => {
        setActiveProject(project);
        setLoading(true);
        fetch(`/api/report/${encodeURIComponent(project.key)}`)
            .then(res => res.json())
            .then(data => {
                setProjectData({
                    ...data,
                    projectName: project.name
                });
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    const handleShowIssues = (type, severity) => {
        if (!projectData) return;
        
        let filtered = projectData.issues;
        if (type !== 'all') {
            filtered = filtered.filter(i => i.type === type);
        }
        if (severity) {
            filtered = filtered.filter(i => i.severity === severity);
        }
        
        setIssueModal({
            isOpen: true,
            type,
            severity,
            filteredIssues: filtered
        });
    };

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
            <Sidebar 
                groupedProjects={groupedProjects} 
                onSelectProject={handleSelectProject}
                activeProjectKey={activeProject?.key}
            />
            
            <main className="flex-1 flex flex-col relative overflow-hidden">
                <Dashboard 
                    projectData={projectData}
                    loading={loading}
                    onShowIssues={handleShowIssues}
                    onShowHistory={(key) => window.location.href = `/scan_history/${encodeURIComponent(key)}`}
                    onShowGlobalScans={() => setIsGlobalModalOpen(true)}
                />
            </main>
            
            <IssueModal 
                isOpen={issueModal.isOpen}
                onClose={() => setIssueModal({ ...issueModal, isOpen: false })}
                projectName={projectData?.projectName || ''}
                issues={issueModal.filteredIssues}
            />
            
            <GlobalScansModal 
                isOpen={isGlobalModalOpen}
                onClose={() => setIsGlobalModalOpen(false)}
            />
        </div>
    );
}

export default App;
