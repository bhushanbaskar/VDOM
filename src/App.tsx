import { useState, useEffect, useMemo } from "react";
import { SimulatedPagePreview } from "./components/SimulatedPagePreview";
import { InfiniteCanvas } from "./components/InfiniteCanvas";
import { InspectorPanel } from "./components/InspectorPanel";
import { simulatedPages } from "./data/simulatedPages";
import { extensionFiles } from "./data/extensionFiles";
import { SimulatedDOMNode } from "./types";
import { 
  Compass, 
  Settings, 
  HelpCircle, 
  Maximize2, 
  Download, 
  FolderGit2, 
  Sparkles, 
  Terminal,
  Grid3X3,
  Layers,
  Activity,
  UserCheck,
  Search
} from "lucide-react";

// Proportional tree layout engine for n8n nodes on infinite canvas
function calculateTreeLayout(
  nodes: Record<string, SimulatedDOMNode>,
  rootId: string,
  expandedNodeIds: Set<string>,
  visibleNodeIds: Set<string> | null
): Record<string, { x: number; y: number }> {
  const positions: Record<string, { x: number; y: number }> = {};
  const subtreeHeights: Record<string, number> = {};
  
  // Filter children list to only include visible nodes
  const getVisibleChildren = (id: string): string[] => {
    const node = nodes[id];
    if (!node || !node.children) return [];
    if (!visibleNodeIds) return node.children;
    return node.children.filter(childId => visibleNodeIds.has(childId));
  };

  // Calculate heights of subtrees dynamically
  function measureSubtree(id: string): number {
    const node = nodes[id];
    if (!node) return 0;
    
    const visibleChildren = getVisibleChildren(id);
    
    if (!expandedNodeIds.has(id) || visibleChildren.length === 0) {
      subtreeHeights[id] = 1;
      return 1;
    }
    
    let total = 0;
    for (const childId of visibleChildren) {
      total += measureSubtree(childId);
    }
    subtreeHeights[id] = Math.max(total, 1);
    return subtreeHeights[id];
  }
  
  measureSubtree(rootId);
  
  const colWidth = 280; // horizontal spacing between parent and child nodes
  const rowHeight = 85; // vertical separation space

  function positionNodes(id: string, startX: number, startY: number, totalHeight: number) {
    const node = nodes[id];
    if (!node) return;
    
    // Align node to vertical center of its calculated tree layer boundaries
    positions[id] = {
      x: startX,
      y: startY + (totalHeight * rowHeight) / 2 - 35 // 35 is half of node height
    };
    
    const visibleChildren = getVisibleChildren(id);
    if (!expandedNodeIds.has(id) || visibleChildren.length === 0) {
      return;
    }
    
    let currentY = startY;
    for (const childId of visibleChildren) {
      const childHeight = subtreeHeights[childId] || 1;
      positionNodes(childId, startX + colWidth, currentY, childHeight);
      currentY += childHeight * rowHeight;
    }
  }
  
  const rootHeight = subtreeHeights[rootId] || 1;
  positionNodes(rootId, 40, 40, rootHeight);
  
  return positions;
}

export default function App() {
  const [selectedPageId, setSelectedPageId] = useState<string>("product-grid");
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [canvasSearchQuery, setCanvasSearchQuery] = useState<string>("");
  const [canvasFilter, setCanvasFilter] = useState<string>("all");
  
  // Get currently selected simulated page data
  const currentPage = useMemo(() => {
    return simulatedPages[selectedPageId] || simulatedPages["product-grid"];
  }, [selectedPageId]);

  // Collapsible branch state
  const [expandedNodeIds, setExpandedNodeIds] = useState<Set<string>>(new Set());

  // Automatically expand initial levels when switching pages to populate canvas nicely
  useEffect(() => {
    if (!currentPage) return;
    
    const initialSet = new Set<string>();
    initialSet.add(currentPage.rootId);
    
    // Also auto-expand first-level container elements to avoid starting completely collapsed
    const rootNode = currentPage.nodes[currentPage.rootId];
    if (rootNode && rootNode.children) {
      rootNode.children.forEach(childId => {
        const childNode = currentPage.nodes[childId];
        if (childNode && childNode.children && childNode.children.length > 0) {
          initialSet.add(childId);
          // Expand one level deeper for product-grid list components
          if (selectedPageId === "product-grid" && childId === "grid") {
            initialSet.add("product-card");
            initialSet.add("image-wrapper");
            initialSet.add("card-info");
          }
        }
      });
    }
    
    setExpandedNodeIds(initialSet);
    // Default to selecting the root element of the newly loaded page
    setSelectedNodeId(currentPage.rootId);
  }, [selectedPageId, currentPage]);

  // Find nodes that match search query and filter criteria
  const matchedNodeIds = useMemo(() => {
    const nodes = currentPage.nodes;
    const matched = new Set<string>();
    const query = canvasSearchQuery.trim().toLowerCase();
    
    Object.keys(nodes).forEach(id => {
      const node = nodes[id];
      
      // Match search query
      let queryMatch = true;
      if (query) {
        const tagMatch = node.tagName.toLowerCase().includes(query);
        const idMatch = node.idAttribute?.toLowerCase().includes(query) || node.id.toLowerCase().includes(query);
        const classMatch = node.classes.some(cls => cls.toLowerCase().includes(query));
        queryMatch = tagMatch || idMatch || classMatch;
      }
      
      // Match filter criteria
      let filterMatch = true;
      if (canvasFilter === "attributes") {
        filterMatch = Object.keys(node.attributes).filter(k => k !== "class" && k !== "style").length > 0;
      } else if (canvasFilter === "inline-styles") {
        filterMatch = node.styles.some(s => s.source === "inline");
      } else if (canvasFilter === "text") {
        filterMatch = !!node.textContent && node.textContent.trim().length > 0;
      } else if (canvasFilter === "boundary") {
        filterMatch = !!node.componentBoundary;
      } else if (canvasFilter === "conflicts") {
        filterMatch = node.styles.some(s => !s.applied);
      }
      
      if (queryMatch && filterMatch) {
        matched.add(id);
      }
    });

    return matched;
  }, [currentPage, canvasSearchQuery, canvasFilter]);

  // Derive visibleNodeIds: matched nodes and all of their ancestors
  const visibleNodeIds = useMemo(() => {
    // If no search or filter is active, return null to show the normal full tree
    if (!canvasSearchQuery.trim() && canvasFilter === "all") {
      return null;
    }
    
    const finalSet = new Set<string>();
    matchedNodeIds.forEach(id => {
      let currId: string | null = id;
      while (currId) {
        finalSet.add(currId);
        currId = currentPage.nodes[currId]?.parentId || null;
      }
    });

    return finalSet;
  }, [matchedNodeIds, currentPage, canvasSearchQuery, canvasFilter]);

  // Derived expanded node IDs when search/filter is active
  const derivedExpandedNodeIds = useMemo(() => {
    if (!visibleNodeIds) {
      return expandedNodeIds;
    }
    // When searching, auto-expand all ancestors of matched nodes to make them visible
    const next = new Set(expandedNodeIds);
    visibleNodeIds.forEach(id => {
      const node = currentPage.nodes[id];
      if (node && node.parentId) {
        next.add(node.parentId);
      }
    });
    return next;
  }, [expandedNodeIds, visibleNodeIds, currentPage]);

  // Calculate coordinates for nodes on the canvas
  const nodePositions = useMemo(() => {
    return calculateTreeLayout(currentPage.nodes, currentPage.rootId, derivedExpandedNodeIds, visibleNodeIds);
  }, [currentPage, derivedExpandedNodeIds, visibleNodeIds]);

  const selectedNode = useMemo(() => {
    if (!selectedNodeId) return null;
    return currentPage.nodes[selectedNodeId] || null;
  }, [selectedNodeId, currentPage]);

  // Handle toggling expand state of collapsible nodes
  const handleToggleExpand = (id: string) => {
    setExpandedNodeIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelectNode = (id: string) => {
    setSelectedNodeId(id);
    
    // Automatically expand all ancestors of the selected node so it's visible on the canvas
    setExpandedNodeIds((prev) => {
      const next = new Set(prev);
      let curr = currentPage.nodes[id];
      while (curr && curr.parentId) {
        next.add(curr.parentId);
        curr = currentPage.nodes[curr.parentId];
      }
      return next;
    });
  };

  const handleHoverNode = (id: string | null) => {
    setHoveredNodeId(id);
  };

  return (
    <div className="flex flex-col h-screen bg-[#0A0A0B] text-gray-300 overflow-hidden font-sans select-none">
      
      {/* Top Banner Header / Toolbar */}
      <header className="h-14 border-b border-[#1F1F23] bg-[#0F0F12] flex items-center justify-between px-4 shrink-0 shadow-md">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center shadow-lg shadow-blue-600/30">
              <Compass className="w-5 h-5 text-white animate-spin-slow" />
            </div>
            <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
              DOM-FLOW 
              <span className="text-[11px] text-gray-500 font-normal ml-2">v1.4.2</span>
            </h1>
          </div>
          <div className="h-4 w-px bg-[#2A2A2F]"></div>
          <div className="flex items-center bg-[#18181B] rounded px-3 py-1.5 border border-[#2A2A2F]">
            <span className="text-[11px] text-gray-500 mr-2">TARGET:</span>
            <span className="text-[11px] text-blue-400 font-mono">
              {selectedPageId === "product-grid" 
                ? "https://app.dashboard.io/products" 
                : selectedPageId === "profile-form" 
                ? "https://app.dashboard.io/settings" 
                : "https://app.dashboard.io/analytics"}
            </span>
          </div>
        </div>

        {/* Workspace Quick Settings & Simulator Select */}
        <div className="flex items-center gap-3">
          <div className="flex bg-[#18181B] border border-[#2A2A2F] p-1 rounded-lg">
            <button
              onClick={() => setSelectedPageId("product-grid")}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all flex items-center gap-1.5 cursor-pointer border ${
                selectedPageId === "product-grid"
                  ? "bg-blue-600/10 text-blue-400 border-blue-600/30 font-semibold"
                  : "text-gray-400 hover:text-gray-200 border-transparent"
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
              Product Grid
            </button>
            <button
              onClick={() => setSelectedPageId("profile-form")}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all flex items-center gap-1.5 cursor-pointer border ${
                selectedPageId === "profile-form"
                  ? "bg-blue-600/10 text-blue-400 border-blue-600/30 font-semibold"
                  : "text-gray-400 hover:text-gray-200 border-transparent"
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              Settings Form
            </button>
            <button
              onClick={() => setSelectedPageId("analytics-dashboard")}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all flex items-center gap-1.5 cursor-pointer border ${
                selectedPageId === "analytics-dashboard"
                  ? "bg-blue-600/10 text-blue-400 border-blue-600/30 font-semibold"
                  : "text-gray-400 hover:text-gray-200 border-transparent"
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              Analytics Dark
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Grid Workspace */}
      <main className="flex-1 flex min-h-0 bg-[#0A0A0B] p-4 gap-4 overflow-hidden">
        
        {/* PANEL 1: Simulated Live web page view (30% width) */}
        <section className="w-[30%] flex flex-col h-full min-w-[280px]">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-3xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-blue-400" />
              Live Interactive View
            </h2>
            <span className="text-[10px] text-gray-500 font-mono">
              Nodes: {Object.keys(currentPage.nodes).length}
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <SimulatedPagePreview
              nodes={currentPage.nodes}
              rootId={currentPage.rootId}
              hoveredNodeId={hoveredNodeId}
              selectedNodeId={selectedNodeId}
              onHoverNode={handleHoverNode}
              onSelectNode={handleSelectNode}
            />
          </div>
        </section>

        {/* PANEL 2: n8n pipeline node tree on infinite canvas (45% width) */}
        <section className="flex-1 flex flex-col h-full min-w-[350px]">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-3xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              DOM Pipeline (n8n node structure)
            </h2>
            <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono bg-[#0F0F12] px-2 py-0.5 rounded border border-[#1F1F23]">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <span>Double-click node to expand branch / focus</span>
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="bg-[#0F0F12] border border-[#1F1F23] rounded-lg p-2 mb-2 flex flex-wrap items-center gap-2 shrink-0">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[180px]">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={canvasSearchQuery}
                onChange={(e) => setCanvasSearchQuery(e.target.value)}
                placeholder="Search tag, #id, .class..."
                className="w-full bg-[#18181B] border border-[#2A2A2F] focus:border-blue-500/80 rounded pl-8 pr-8 py-1 text-xs text-gray-200 placeholder-gray-500 focus:outline-none font-mono"
              />
              {canvasSearchQuery && (
                <button 
                  onClick={() => setCanvasSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 text-xs font-mono"
                >
                  ✕
                </button>
              )}
            </div>
            
            {/* Filter Selector */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-gray-500 font-mono">FILTER:</span>
              <select
                value={canvasFilter}
                onChange={(e) => setCanvasFilter(e.target.value)}
                className="bg-[#18181B] border border-[#2A2A2F] text-xs text-gray-300 px-2 py-1 rounded focus:outline-none focus:border-blue-500/80 font-mono cursor-pointer"
              >
                <option value="all">All Elements</option>
                <option value="attributes">Has Custom Attributes</option>
                <option value="inline-styles">Has Inline Styles</option>
                <option value="text">Has Text Content</option>
                <option value="boundary">Component Boundaries</option>
                <option value="conflicts">Style Conflicts / Overridden</option>
              </select>
            </div>
          </div>

          <div className="flex-1 min-h-0">
            <InfiniteCanvas
              nodes={currentPage.nodes}
              rootId={currentPage.rootId}
              expandedNodeIds={derivedExpandedNodeIds}
              hoveredNodeId={hoveredNodeId}
              selectedNodeId={selectedNodeId}
              nodePositions={nodePositions}
              onHoverNode={handleHoverNode}
              onSelectNode={handleSelectNode}
              onToggleExpand={handleToggleExpand}
              matchedNodeIds={matchedNodeIds}
              isSearchActive={!!canvasSearchQuery.trim() || canvasFilter !== "all"}
            />
          </div>
        </section>

        {/* PANEL 3: DevTools element styles inspector & file generator (25% width) */}
        <section className="w-[28%] flex flex-col h-full min-w-[300px]">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-3xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-blue-400" />
              Styles Auditor & Exporter
            </h2>
          </div>
          <div className="flex-1 min-h-0">
            <InspectorPanel
              selectedNode={selectedNode}
              extensionFiles={extensionFiles}
            />
          </div>
        </section>

      </main>
    </div>
  );
}
