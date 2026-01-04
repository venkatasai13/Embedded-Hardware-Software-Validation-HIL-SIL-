
import React, { useState, useCallback, useMemo } from 'react';
import { 
  File, 
  Folder, 
  ChevronRight, 
  ChevronDown, 
  Download, 
  Copy, 
  Check, 
  Github, 
  Search,
  BookOpen,
  Terminal,
  Cpu,
  Layers,
  Bug
} from 'lucide-react';
import { INITIAL_STRUCTURE } from './constants';
import { FileNode } from './types';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(INITIAL_STRUCTURE[0]);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['manual-testing', 'automation', 'docs']));
  const [copied, setCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleFolder = (path: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  const handleCopy = async () => {
    if (selectedFile?.content) {
      await navigator.clipboard.writeText(selectedFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const flattenFiles = useCallback((nodes: FileNode[]): FileNode[] => {
    let result: FileNode[] = [];
    nodes.forEach(node => {
      if (node.type === 'file') {
        result.push(node);
      } else if (node.children) {
        result = [...result, ...flattenFiles(node.children)];
      }
    });
    return result;
  }, []);

  const filteredStructure = useMemo(() => {
    if (!searchTerm) return INITIAL_STRUCTURE;
    
    const searchRecursive = (nodes: FileNode[]): FileNode[] => {
      return nodes.reduce((acc: FileNode[], node) => {
        if (node.name.toLowerCase().includes(searchTerm.toLowerCase())) {
          acc.push(node);
        } else if (node.children) {
          const matchingChildren = searchRecursive(node.children);
          if (matchingChildren.length > 0) {
            acc.push({ ...node, children: matchingChildren });
          }
        }
        return acc;
      }, []);
    };
    
    return searchRecursive(INITIAL_STRUCTURE);
  }, [searchTerm]);

  const renderFileTree = (nodes: FileNode[], depth = 0) => {
    return nodes.map((node) => {
      const isExpanded = expandedFolders.has(node.path);
      const isSelected = selectedFile?.path === node.path;

      return (
        <div key={node.path} className="select-none">
          <div
            className={`flex items-center gap-2 py-1.5 px-3 cursor-pointer transition-colors duration-150 rounded-md text-sm ${
              isSelected ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-200'
            }`}
            style={{ paddingLeft: `${depth * 16 + 12}px` }}
            onClick={() => {
              if (node.type === 'folder') {
                toggleFolder(node.path);
              } else {
                setSelectedFile(node);
              }
            }}
          >
            {node.type === 'folder' ? (
              <>
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <Folder size={16} className={isSelected ? 'text-white' : 'text-indigo-500'} />
              </>
            ) : (
              <>
                <div className="w-3.5" />
                <File size={16} className={isSelected ? 'text-white' : 'text-slate-400'} />
              </>
            )}
            <span className="truncate">{node.name}</span>
          </div>
          {node.type === 'folder' && isExpanded && node.children && (
            <div>{renderFileTree(node.children, depth + 1)}</div>
          )}
        </div>
      );
    });
  };

  const getLanguageColor = (lang?: string) => {
    switch(lang) {
      case 'python': return 'text-blue-500';
      case 'markdown': return 'text-slate-500';
      case 'text': return 'text-slate-400';
      default: return 'text-indigo-500';
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg text-white">
            <Cpu size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-tight">HIL/SIL Project Scaffolder</h1>
            <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">Hardware-Software Validation Tool</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            <Github size={18} />
            <span>View GitHub Guide</span>
          </a>
          <button 
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg active:scale-95"
            onClick={() => alert('Feature coming soon: ZIP generation for your project structure!')}
          >
            <Download size={18} />
            Download Structure
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-slate-200 flex flex-col shrink-0 overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search files..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-100 border-none rounded-md py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 scrollbar-hide">
            <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Project Files</div>
            {renderFileTree(filteredStructure)}
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-200">
             <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  QA MATURITY DASHBOARD
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white p-2 rounded border border-slate-200 flex items-center gap-2">
                    <Terminal size={14} className="text-indigo-500" />
                    <span className="text-[10px] font-bold">SIL Ready</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-200 flex items-center gap-2">
                    <Layers size={14} className="text-indigo-500" />
                    <span className="text-[10px] font-bold">HIL Docs</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-200 flex items-center gap-2">
                    <Bug size={14} className="text-indigo-500" />
                    <span className="text-[10px] font-bold">Bug Repo</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-200 flex items-center gap-2">
                    <BookOpen size={14} className="text-indigo-500" />
                    <span className="text-[10px] font-bold">Test Plan</span>
                  </div>
                </div>
             </div>
          </div>
        </aside>

        {/* Content Viewer */}
        <main className="flex-1 bg-white flex flex-col overflow-hidden">
          {selectedFile ? (
            <>
              {/* File Info Header */}
              <div className="h-12 border-b border-slate-100 flex items-center justify-between px-6 shrink-0 bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <File size={16} className="text-slate-400" />
                  <span className="text-sm font-semibold text-slate-700">{selectedFile.path}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider bg-indigo-50 ${getLanguageColor(selectedFile.language)}`}>
                    {selectedFile.language || 'text'}
                  </span>
                </div>
                <button 
                  onClick={handleCopy}
                  className="flex items-center gap-2 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors bg-white px-3 py-1 rounded-full border border-indigo-100 shadow-sm hover:shadow-md"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy to Clipboard'}
                </button>
              </div>
              
              {/* Code Editor Preview */}
              <div className="flex-1 overflow-auto p-6 bg-white">
                <div className="max-w-4xl mx-auto">
                  <div className="rounded-xl border border-slate-200 shadow-sm overflow-hidden bg-slate-900">
                    <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      <span className="ml-2 text-[10px] text-slate-400 font-medium tracking-tight">source_preview</span>
                    </div>
                    <pre className="p-6 text-sm text-slate-300 overflow-x-auto leading-relaxed">
                      <code>{selectedFile.content}</code>
                    </pre>
                  </div>

                  <div className="mt-8 p-6 bg-indigo-50 rounded-xl border border-indigo-100">
                    <h3 className="text-indigo-900 font-bold mb-2 flex items-center gap-2">
                      <BookOpen size={18} />
                      Why is this important?
                    </h3>
                    <p className="text-indigo-800/80 text-sm leading-relaxed">
                      This folder structure shows high QA maturity to potential employers. By separating 
                      <span className="font-bold"> Manual</span>, <span className="font-bold">SIL</span>, and 
                      <span className="font-bold"> HIL</span> testing, you demonstrate a deep understanding 
                      of the embedded V-model and validation lifecycle.
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-12 text-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <File size={40} className="text-slate-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-600 mb-2">No file selected</h3>
              <p className="max-w-xs">Select a file from the project structure on the left to preview its professional content and structure.</p>
            </div>
          )}
        </main>
      </div>

      {/* Footer Info Bar */}
      <footer className="h-8 bg-slate-900 text-slate-400 flex items-center justify-between px-4 text-[10px] font-medium tracking-wide uppercase shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
            <span>Embedded QA v1.0.0</span>
          </div>
          <span>UTF-8</span>
          <span>Markdown | Python | Text</span>
        </div>
        <div>
          Created for Recruitment Excellence & Engineering Maturity
        </div>
      </footer>
    </div>
  );
};

export default App;
