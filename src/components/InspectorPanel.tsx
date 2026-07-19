import React, { useState } from "react";
import { SimulatedDOMNode, ExtensionFile } from "../types";
import { 
  Terminal, 
  HelpCircle, 
  Code2, 
  Tag, 
  Settings, 
  Download, 
  Copy, 
  Check, 
  Search, 
  Info,
  Layers,
  Sparkles,
  FileCode,
  AlertTriangle
} from "lucide-react";

interface InspectorPanelProps {
  selectedNode: SimulatedDOMNode | null;
  extensionFiles: ExtensionFile[];
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  selectedNode,
  extensionFiles,
}) => {
  const [activeTab, setActiveTab] = useState<"styles" | "attributes" | "extension">("styles");
  const [stylesFilter, setStylesFilter] = useState<"all" | "applied" | "overridden">("all");
  const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
  const [copiedIndex, setCopiedIndex] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(true);
    setTimeout(() => setCopiedIndex(false), 2000);
  };

  const handleDownloadFile = (file: ExtensionFile) => {
    const blob = new Blob([file.content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    // Generate a simple manifest file script to copy
    let downloadScript = `// Run this in terminal to create files:
mkdir -p dom-flow-extension/icons
`;
    extensionFiles.forEach(file => {
      downloadScript += `\ncat << 'EOF' > dom-flow-extension/${file.name}\n${file.content}\nEOF\n`;
    });
    
    const blob = new Blob([downloadScript], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "setup_extension.sh";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Filter styles based on selected sub-tab
  const filteredStyles = selectedNode
    ? selectedNode.styles.filter((style) => {
        if (stylesFilter === "applied") return style.applied;
        if (stylesFilter === "overridden") return !style.applied;
        return true;
      }).filter((style) => 
        style.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        style.value.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const selectedFile = extensionFiles[selectedFileIndex];

  return (
    <div className="flex flex-col h-full bg-[#0F0F12] border border-[#1F1F23] rounded-xl overflow-hidden shadow-2xl text-xs">
      {/* Panel Navigation */}
      <div className="bg-[#0A0A0B] border-b border-[#1F1F23] px-3 py-1 flex items-center justify-between shrink-0">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab("styles")}
            className={`px-3 py-2 border-b-2 font-medium transition-colors cursor-pointer ${
              activeTab === "styles"
                ? "border-blue-500 text-white font-semibold"
                : "border-transparent text-gray-400 hover:text-white"
            }`}
          >
            Styles Audit
          </button>
          <button
            onClick={() => setActiveTab("attributes")}
            className={`px-3 py-2 border-b-2 font-medium transition-colors cursor-pointer ${
              activeTab === "attributes"
                ? "border-blue-500 text-white font-semibold"
                : "border-transparent text-gray-400 hover:text-white"
            }`}
          >
            Attributes & DOM
          </button>
          <button
            onClick={() => setActiveTab("extension")}
            className={`px-3 py-2 border-b-2 font-medium transition-colors cursor-pointer ${
              activeTab === "extension"
                ? "border-blue-500 text-white font-semibold"
                : "border-transparent text-gray-400 hover:text-white"
            }`}
          >
            Extension Code
          </button>
        </div>
        <div className="flex items-center text-gray-500">
          <Terminal className="w-4 h-4 text-gray-600 mr-1" />
          <span className="font-mono text-[10px]">v1.0.0</span>
        </div>
      </div>

      {/* Selected Element Title Banner */}
      <div className="bg-[#18181B] border-b border-[#1F1F23] px-4 py-3 shrink-0 flex items-center justify-between">
        {selectedNode ? (
          <div className="flex items-center gap-2 min-w-0">
            <span className="bg-blue-950/40 border border-blue-900/50 text-blue-300 font-mono font-bold px-2 py-0.5 rounded uppercase text-[10px]">
              {selectedNode.tagName}
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-gray-200 truncate font-semibold">
                {selectedNode.idAttribute ? `#${selectedNode.idAttribute}` : "." + selectedNode.classes.slice(0, 1).join(".") || ""}
              </span>
              <span className="text-[10px] text-gray-500 truncate">
                ID: {selectedNode.id}
              </span>
            </div>
          </div>
        ) : (
          <div className="text-gray-500 italic py-1">No active DOM node selected</div>
        )}

        {selectedNode?.componentBoundary && (
          <span className="text-[9px] bg-emerald-950/80 border border-emerald-800/60 text-emerald-400 px-2 py-0.5 rounded flex items-center gap-1 shrink-0 font-mono">
            <Layers className="w-3 h-3" />
            {selectedNode.componentBoundary} Boundary
          </span>
        )}
      </div>

      {/* Main Tab Area Content */}
      <div className="flex-1 overflow-y-auto min-h-0 bg-[#0F0F12]/30">
        
        {/* ============= TAB 1: STYLES INSPECTOR ============= */}
        {activeTab === "styles" && (
          <div className="p-4 flex flex-col h-full min-h-[300px]">
            {selectedNode ? (
              <>
                {/* Search & Filter Toolbar */}
                <div className="flex gap-1.5 items-center mb-3 shrink-0">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Filter properties..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-[#18181B] border border-[#2A2A2F] focus:border-blue-500/80 rounded-lg pl-7 pr-3 py-1 text-gray-200 placeholder-gray-600 focus:outline-none font-mono"
                    />
                  </div>
                  <div className="flex bg-[#18181B] border border-[#2A2A2F] p-0.5 rounded-lg text-[10px] font-mono">
                    <button
                      onClick={() => setStylesFilter("all")}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        stylesFilter === "all" ? "bg-[#2A2A2F] text-white" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setStylesFilter("applied")}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        stylesFilter === "applied" ? "bg-[#2A2A2F] text-green-400 font-semibold" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Applied
                    </button>
                    <button
                      onClick={() => setStylesFilter("overridden")}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        stylesFilter === "overridden" ? "bg-[#2A2A2F] text-red-400 font-semibold" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Overridden
                    </button>
                  </div>
                </div>

                {/* Legend Tip */}
                <div className="bg-[#18181B] border border-[#2A2A2F] rounded-xl p-2.5 mb-4 text-gray-400 flex flex-col gap-1.5 shrink-0">
                  <div className="flex items-center gap-1.5 text-gray-300 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    <span>Real-time CSS Style Auditor</span>
                  </div>
                  <p className="text-[10px] leading-relaxed">
                    Shows applied CSS vs overridden styles. Overridden properties are <span className="line-through text-gray-600 font-mono">striked-through</span> and listed with exact reasons (e.g., layout boundaries, static coordinates ignored, or higher class specificity matches).
                  </p>
                </div>

                {/* Style Conflict Diagnostics Section */}
                {selectedNode.styles.some(style => !style.applied) && (
                  <div className="bg-[#1C0F11] border border-red-950/80 rounded-xl p-3 mb-4 shrink-0 flex flex-col gap-2 shadow-sm">
                    <div className="flex items-center gap-1.5 text-red-400 font-semibold text-2xs uppercase tracking-wider">
                      <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />
                      <span>Style Conflicts Detected ({selectedNode.styles.filter(s => !s.applied).length})</span>
                    </div>
                    
                    <div className="text-[10px] text-gray-400 leading-normal">
                      Some styles are overridden by other selectors or failed to apply due to parent/layout constraints.
                    </div>

                    <div className="space-y-1.5 mt-1 max-h-[140px] overflow-y-auto pr-1">
                      {selectedNode.styles.filter(style => !style.applied).map((style, i) => {
                        const isOverridden = style.reason?.toLowerCase().includes("overridden") || 
                                             style.reason?.toLowerCase().includes("specificity") ||
                                             style.reason?.toLowerCase().includes("rule");
                        
                        return (
                          <div 
                            key={i} 
                            className={`p-2 rounded border font-mono text-[10px] flex flex-col gap-1 transition-colors ${
                              isOverridden 
                                ? "bg-[#251214] border-red-900/40" 
                                : "bg-[#221612] border-amber-950/40"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-gray-300 flex items-center gap-1">
                                <span className={`w-1.5 h-1.5 rounded-full ${isOverridden ? "bg-red-500" : "bg-amber-500"}`} />
                                <span className="text-gray-400 line-through">{style.name}</span>
                              </span>
                              <span className="text-gray-500 line-through">{style.value}</span>
                            </div>
                            <div className={`text-[9px] px-1.5 py-0.5 rounded border leading-tight ${
                              isOverridden 
                                ? "bg-red-500/5 border-red-500/15 text-red-300" 
                                : "bg-amber-500/5 border-amber-500/15 text-amber-300"
                            }`}>
                              <span className="font-sans font-bold uppercase tracking-wider mr-1 text-[8px]">
                                {isOverridden ? "Overridden:" : "Ignored:"}
                              </span>
                              {style.reason}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Styles List */}
                <div className="flex-1 overflow-y-auto space-y-1 min-h-[150px]">
                  {filteredStyles.length > 0 ? (
                    filteredStyles.map((style, i) => (
                      <div
                        key={i}
                        className={`p-2.5 rounded-lg border flex flex-col gap-1 transition-colors ${
                          style.applied
                            ? "bg-[#18181B]/80 border-[#2A2A2F]/50 hover:bg-[#18181B]"
                            : "bg-red-950/10 border-red-950/30 hover:bg-red-950/20"
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono">
                          <div className="flex items-center gap-1.5">
                            {/* Bullet indicator */}
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              style.applied ? "bg-emerald-500" : "bg-red-500 animate-pulse"
                            }`} />
                            
                            <span className={`font-semibold tracking-tight ${
                              style.applied ? "text-blue-300" : "text-gray-500 line-through"
                            }`}>
                              {style.name}
                            </span>
                          </div>
                          
                          <span className={`font-medium ${
                            style.applied ? "text-gray-100" : "text-gray-400 line-through"
                          }`}>
                            {style.value};
                          </span>
                        </div>

                        {/* Extra Diagnostic Details */}
                        <div className="flex items-center justify-between text-[10px] mt-0.5 border-t border-[#1F1F23]/60 pt-1">
                          <span className="text-gray-500">
                            Source: <span className="text-gray-400 font-mono font-medium">{style.source}</span>
                          </span>

                          {!style.applied && style.reason && (
                            <div className="text-red-400 bg-red-500/10 border border-red-500/20 rounded px-1.5 py-0.5 font-mono text-[9px] max-w-[85%] leading-tight">
                              {style.reason}
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-gray-600 font-mono text-center py-8">
                      No matching style properties found.
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500 font-mono">
                <Info className="w-8 h-8 text-slate-700 mb-2" />
                <p>Select any node in the simulated tree layout or infinite canvas to inspect its CSS specificity rules.</p>
              </div>
            )}
          </div>
        )}

        {/* ============= TAB 2: ATTRIBUTES & DOM DETAILS ============= */}
        {activeTab === "attributes" && (
          <div className="p-4 space-y-4">
            {selectedNode ? (
              <>
                {/* CSS Class List */}
                <div className="space-y-1.5">
                  <div className="text-gray-400 font-medium flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-gray-500" />
                    <span>Tailwind Classes ({selectedNode.classes.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1 bg-[#18181B] border border-[#2A2A2F] p-2.5 rounded-xl">
                    {selectedNode.classes.length > 0 ? (
                      selectedNode.classes.map((cls, i) => (
                        <span
                          key={i}
                          className="bg-[#131316] text-blue-300 font-mono px-1.5 py-0.5 rounded border border-[#2A2A2F] hover:border-blue-500/40 transition-colors"
                        >
                          .{cls}
                        </span>
                      ))
                    ) : (
                      <span className="text-gray-600 italic">No classes applied</span>
                    )}
                  </div>
                </div>

                {/* HTML Attributes */}
                <div className="space-y-1.5">
                  <div className="text-gray-400 font-medium flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-gray-500" />
                    <span>Custom Attributes</span>
                  </div>
                  <div className="bg-[#18181B] border border-[#2A2A2F] p-2.5 rounded-xl space-y-1.5 font-mono">
                    {Object.keys(selectedNode.attributes).length > 0 ? (
                      Object.entries(selectedNode.attributes).map(([key, val]) => (
                        <div key={key} className="flex justify-between border-b border-[#1F1F23]/60 pb-1 last:border-0 last:pb-0">
                          <span className="text-gray-400 font-semibold">{key}</span>
                          <span className="text-amber-300">"{val}"</span>
                        </div>
                      ))
                    ) : (
                      <span className="text-gray-600 italic">No attributes present</span>
                    )}
                  </div>
                </div>

                {/* textContent */}
                {selectedNode.textContent && (
                  <div className="space-y-1.5">
                    <div className="text-gray-400 font-medium">Text Content</div>
                    <div className="bg-[#18181B] border border-[#2A2A2F] p-2.5 rounded-xl font-mono text-gray-300 whitespace-pre-wrap leading-relaxed">
                      "{selectedNode.textContent}"
                    </div>
                  </div>
                )}

                {/* Parent - Child Quick Links */}
                <div className="space-y-1.5 border-t border-[#1F1F23] pt-3">
                  <div className="text-gray-500 font-mono font-bold text-[10px]">HIERARCHY LINKS</div>
                  <div className="grid grid-cols-2 gap-2 text-center font-mono">
                    <div className="bg-[#131316] p-2 rounded-lg border border-[#2A2A2F] flex flex-col gap-0.5">
                      <span className="text-gray-500 text-[9px]">PARENT ID</span>
                      <span className="text-gray-300 truncate">
                        {selectedNode.parentId ? `#${selectedNode.parentId}` : "NULL (Root)"}
                      </span>
                    </div>
                    <div className="bg-[#131316] p-2 rounded-lg border border-[#2A2A2F] flex flex-col gap-0.5">
                      <span className="text-gray-500 text-[9px]">CHILDREN COUNT</span>
                      <span className="text-gray-300">
                        {selectedNode.children.length} items
                      </span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 text-gray-500 font-mono">
                <Info className="w-8 h-8 text-gray-700 mb-2" />
                <p>Select any node to audit its specific attributes and classes.</p>
              </div>
            )}
          </div>
        )}

        {/* ============= TAB 3: EXTENSION CODE GENERATOR ============= */}
        {activeTab === "extension" && (
          <div className="flex flex-col h-full min-h-[350px]">
            {/* File List Selector */}
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[#1F1F23] bg-[#0A0A0B] shrink-0 overflow-x-auto select-none">
              {extensionFiles.map((file, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSelectedFileIndex(i);
                    setCopiedIndex(false);
                  }}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors border ${
                    selectedFileIndex === i
                      ? "bg-blue-600 border-blue-600 text-white font-bold"
                      : "bg-[#0F0F12] border-[#2A2A2F] text-gray-400 hover:text-white"
                  }`}
                >
                  <FileCode className="w-3 h-3" />
                  {file.name}
                </button>
              ))}
            </div>

            {/* Selected File Description */}
            <div className="bg-[#0A0A0B] border-b border-[#1F1F23] p-2.5 text-[10px] text-gray-500 font-mono shrink-0">
              <span className="font-semibold text-gray-400">Description:</span> {selectedFile.description}
            </div>

            {/* Code Workspace */}
            <div className="flex-1 p-3 flex flex-col min-h-[220px]">
              {/* File action buttons */}
              <div className="flex justify-between items-center mb-1.5 shrink-0">
                <span className="font-mono text-[10px] text-blue-400 font-semibold uppercase tracking-wider">
                  Source: {selectedFile.name} ({selectedFile.language})
                </span>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => handleCopy(selectedFile.content)}
                    className="p-1.5 bg-[#18181B] border border-[#2A2A2F] hover:border-blue-500/40 text-gray-300 hover:text-white rounded cursor-pointer transition-colors flex items-center gap-1"
                    title="Copy to Clipboard"
                  >
                    {copiedIndex ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-400" />
                        <span className="text-[9px] text-green-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-[9px]">Copy</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleDownloadFile(selectedFile)}
                    className="p-1.5 bg-[#18181B] border border-[#2A2A2F] hover:border-blue-500/40 text-gray-300 hover:text-white rounded cursor-pointer transition-colors flex items-center gap-1"
                    title="Download this file"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="text-[9px]">Save File</span>
                  </button>
                </div>
              </div>

              {/* Code Panel Display */}
              <div className="flex-1 bg-[#050507] border border-[#1F1F23] rounded-xl p-3 font-mono text-[11px] leading-relaxed overflow-auto max-h-[300px]">
                <pre className="text-gray-300">{selectedFile.content}</pre>
              </div>

              {/* Master Packager Downloader */}
              <div className="mt-4 bg-blue-950/10 border border-blue-900/30 p-3 rounded-xl flex flex-col gap-2 shrink-0">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
                  <span className="font-semibold text-gray-200">Chrome Extension Packager</span>
                </div>
                <p className="text-[10px] text-gray-400 leading-relaxed">
                  Export the complete Chrome Extension package with real background service workers, content scripts, and CSS auditors. Once extracted, navigate to <span className="font-mono text-blue-300">chrome://extensions</span>, toggle <span className="font-semibold">Developer mode</span>, and select <span className="font-semibold">Load unpacked</span>.
                </p>
                <button
                  onClick={handleDownloadAll}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1.5 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-blue-600/20 transition-all text-xs"
                >
                  <Download className="w-4 h-4" />
                  Download Extension Shell (setup_extension.sh)
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
