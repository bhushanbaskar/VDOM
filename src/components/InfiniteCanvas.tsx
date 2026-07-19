import React, { useState, useRef, useEffect } from "react";
import { SimulatedDOMNode } from "../types";
import { 
  Layout, 
  Type, 
  Image as ImageIcon, 
  MousePointerClick, 
  Sliders, 
  ChevronRight, 
  Layers,
  ZoomIn,
  ZoomOut,
  Maximize2,
  GitCommit
} from "lucide-react";

interface InfiniteCanvasProps {
  nodes: Record<string, SimulatedDOMNode>;
  rootId: string;
  expandedNodeIds: Set<string>;
  hoveredNodeId: string | null;
  selectedNodeId: string | null;
  nodePositions: Record<string, { x: number; y: number }>;
  onHoverNode: (id: string | null) => void;
  onSelectNode: (id: string) => void;
  onToggleExpand: (id: string) => void;
  matchedNodeIds?: Set<string>;
  isSearchActive?: boolean;
}

export const InfiniteCanvas: React.FC<InfiniteCanvasProps> = ({
  nodes,
  rootId,
  expandedNodeIds,
  hoveredNodeId,
  selectedNodeId,
  nodePositions,
  onHoverNode,
  onSelectNode,
  onToggleExpand,
  matchedNodeIds,
  isSearchActive,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Canvas Transform State
  const [panX, setPanX] = useState<number>(80);
  const [panY, setPanY] = useState<number>(100);
  const [scale, setScale] = useState<number>(0.85);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Handle Dragging / Panning
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest(".node-card") || (e.target as HTMLElement).closest(".canvas-button")) {
      return; // Ignore drags starting on nodes or control buttons
    }
    setIsDragging(true);
    dragStart.current = { x: e.clientX - panX, y: e.clientY - panY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanX(e.clientX - dragStart.current.x);
    setPanY(e.clientY - dragStart.current.y);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Zoom on Wheel
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = 0.05;
    const direction = e.deltaY < 0 ? 1 : -1;
    
    if (!containerRef.current) return;
    
    // Zoom relative to pointer position
    const rect = containerRef.current.getBoundingClientRect();
    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;
    
    const nextScale = Math.min(Math.max(scale + direction * zoomFactor, 0.3), 2.5);
    
    // Adjust pan to zoom into cursor
    const zoomRatio = nextScale / scale;
    setPanX(pointerX - (pointerX - panX) * zoomRatio);
    setPanY(pointerY - (pointerY - panY) * zoomRatio);
    setScale(nextScale);
  };

  // Center on active or root node
  const handleResetZoom = () => {
    const targetId = selectedNodeId || rootId;
    const targetPos = nodePositions[targetId];
    
    if (targetPos && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      // Center the node
      setPanX(rect.width / 2 - targetPos.x * 0.9 - 110);
      setPanY(rect.height / 2 - targetPos.y * 0.9 - 35);
      setScale(0.9);
    } else {
      setPanX(100);
      setPanY(150);
      setScale(0.85);
    }
  };

  // Zoom In / Out Handlers
  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.1, 2.5));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.1, 0.3));
  };

  // Center once initially on root node
  useEffect(() => {
    setTimeout(() => {
      handleResetZoom();
    }, 150);
  }, [rootId]);

  // Smoothly center when selection changes
  useEffect(() => {
    if (selectedNodeId && nodePositions[selectedNodeId] && containerRef.current) {
      const targetPos = nodePositions[selectedNodeId];
      const rect = containerRef.current.getBoundingClientRect();
      setPanX(rect.width / 2 - targetPos.x * 0.95 - 105);
      setPanY(rect.height / 2 - targetPos.y * 0.95 - 35);
      setScale(0.95);
    }
  }, [selectedNodeId]);

  // Map tag name to a clean, descriptive Icon
  const getTagIcon = (tagName: string) => {
    const tag = tagName.toUpperCase();
    if (["DIV", "HEADER", "SECTION", "FOOTER", "MAIN", "FORM", "BODY"].includes(tag)) {
      return <Layout className="w-4 h-4 text-slate-400" />;
    }
    if (["SPAN", "H1", "H2", "H3", "H4", "H5", "H6", "P", "LABEL", "STRONG", "EM"].includes(tag)) {
      return <Type className="w-4 h-4 text-indigo-400" />;
    }
    if (["BUTTON", "A"].includes(tag)) {
      return <MousePointerClick className="w-4 h-4 text-emerald-400" />;
    }
    if (["INPUT", "TEXTAREA", "SELECT", "OPTION"].includes(tag)) {
      return <Sliders className="w-4 h-4 text-amber-400" />;
    }
    if (["IMG", "SVG", "CANVAS"].includes(tag)) {
      return <ImageIcon className="w-4 h-4 text-sky-400" />;
    }
    return <GitCommit className="w-4 h-4 text-slate-400" />;
  };

  // Get color themes based on tag types
  const getTagColorClass = (tagName: string, isSelected: boolean, isHovered: boolean) => {
    const tag = tagName.toUpperCase();
    let border = "border-[#2A2A2F] hover:border-blue-500/50";
    if (isSelected) {
      border = "border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.35)] ring-2 ring-blue-500/30 z-30";
    } else if (isHovered) {
      border = "border-blue-400/80 shadow-[0_0_12px_rgba(59,130,246,0.15)] ring-1 ring-blue-400/20 z-20";
    }
    
    if (["DIV", "HEADER", "SECTION", "FOOTER", "MAIN", "FORM"].includes(tag)) {
      return {
        bg: "bg-[#18181B]",
        border,
        accent: "bg-[#0F0F12] border-[#2A2A2F] text-gray-300"
      };
    }
    if (["SPAN", "H1", "H2", "H3", "H4", "P", "LABEL"].includes(tag)) {
      return {
        bg: "bg-[#18181B]",
        border,
        accent: "bg-blue-950/30 border-blue-900/40 text-blue-300"
      };
    }
    if (["BUTTON", "A"].includes(tag)) {
      return {
        bg: "bg-[#18181B]",
        border,
        accent: "bg-emerald-950/30 border-emerald-900/40 text-emerald-300"
      };
    }
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) {
      return {
        bg: "bg-[#18181B]",
        border,
        accent: "bg-amber-950/30 border-amber-900/40 text-amber-300"
      };
    }
    return {
      bg: "bg-[#18181B]",
      border,
      accent: "bg-[#0F0F12] border-[#2A2A2F] text-gray-400"
    };
  };

  // Render SVG Paths (n8n rounded connectors)
  const renderConnections = () => {
    const paths: React.ReactNode[] = [];
    
    Object.keys(nodePositions).forEach((id) => {
      const parentPos = nodePositions[id];
      const node = nodes[id];
      if (!node || !expandedNodeIds.has(id) || !parentPos) return;
      
      const pOutX = parentPos.x + 210; // Right side of parent card (width is 210)
      const pOutY = parentPos.y + 35;  // Center-right vertical coordinate

      node.children.forEach((childId) => {
        const childPos = nodePositions[childId];
        if (!childPos) return;

        const cInX = childPos.x;         // Left side of child card
        const cInY = childPos.y + 35;    // Center-left vertical coordinate

        // Smooth bezier curve coordinates
        const controlOffset = Math.abs(cInX - pOutX) / 2;
        const d = `M ${pOutX} ${pOutY} C ${pOutX + controlOffset} ${pOutY}, ${cInX - controlOffset} ${cInY}, ${cInX} ${cInY}`;

        const isConnectionHighlighted = 
          hoveredNodeId === id || hoveredNodeId === childId ||
          selectedNodeId === id || selectedNodeId === childId;

        paths.push(
          <g key={`${id}-${childId}`}>
            {/* Glowing active path behind */}
            {isConnectionHighlighted && (
              <path
                d={d}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="4"
                strokeLinecap="round"
                className="opacity-40 filter blur-[2px] transition-all duration-300"
              />
            )}
            
            {/* Main structural path */}
            <path
              d={d}
              fill="none"
              stroke={isConnectionHighlighted ? "#60a5fa" : "#1F1F23"}
              strokeWidth={isConnectionHighlighted ? "2" : "1.5"}
              strokeLinecap="round"
              className="transition-all duration-200"
            />
          </g>
        );
      });
    });

    return paths;
  };

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full bg-[#0A0A0B] overflow-hidden border border-[#1F1F23] rounded-xl select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* Dynamic Background Grid Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-75"
        style={{
          backgroundImage: "radial-gradient(circle, #1A1A1D 1.5px, transparent 1.5px)",
          backgroundSize: `${32 * scale}px ${32 * scale}px`,
          backgroundPosition: `${panX}px ${panY}px`,
          opacity: scale > 0.4 ? 0.8 : 0.3
        }}
      />

      {/* Connection Indicator Bar */}
      <div className="absolute top-3 left-3 bg-[#0F0F12] border border-[#1F1F23] px-3 py-1.5 rounded-lg flex items-center gap-2 text-3xs text-gray-400 font-mono z-10 pointer-events-none shadow-md backdrop-blur-sm">
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
        <span>Canvas Scale: {Math.round(scale * 100)}%</span>
      </div>

      {/* Floating Canvas Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-1.5 z-10">
        <button 
          onClick={handleZoomIn}
          title="Zoom In"
          className="canvas-button p-2 bg-[#18181B] border border-[#2A2A2F] hover:border-blue-500/50 text-gray-400 hover:text-white rounded-lg shadow-lg hover:bg-[#202026] transition-colors cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button 
          onClick={handleZoomOut}
          title="Zoom Out"
          className="canvas-button p-2 bg-[#18181B] border border-[#2A2A2F] hover:border-blue-500/50 text-gray-400 hover:text-white rounded-lg shadow-lg hover:bg-[#202026] transition-colors cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button 
          onClick={handleResetZoom}
          title="Focus Selected / Center"
          className="canvas-button p-2 bg-[#18181B] border border-[#2A2A2F] hover:border-blue-500/50 text-gray-400 hover:text-white rounded-lg shadow-lg hover:bg-[#202026] transition-colors cursor-pointer"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Infinite scale workspace */}
      <div 
        className="absolute inset-0 pointer-events-none origin-top-left"
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${scale})`,
        }}
      >
        {/* Draw edges */}
        <svg className="absolute inset-0 overflow-visible w-full h-full">
          {renderConnections()}
        </svg>

        {/* Draw HTML/Interactive node cards */}
        <div className="absolute inset-0 pointer-events-auto">
          {Object.keys(nodePositions).map((id) => {
            const pos = nodePositions[id];
            const node = nodes[id];
            if (!node || !pos) return null;

            const isHovered = hoveredNodeId === id;
            const isSelected = selectedNodeId === id;
            const isExpanded = expandedNodeIds.has(id);
            const hasChildren = node.children && node.children.length > 0;
            
            const isDirectMatch = matchedNodeIds?.has(id);
            const isDimmed = isSearchActive && !isDirectMatch;

            const { bg, border, accent } = getTagColorClass(node.tagName, isSelected, isHovered);

            // Create display labels/classes preview
            const classesPreview = node.classes.length > 0 
              ? `.${node.classes.slice(0, 2).join(".")}`
              : "";
            
            const subLabel = node.idAttribute 
              ? `#${node.idAttribute}` 
              : classesPreview || `<${node.tagName.toLowerCase()}>`;

            return (
              <div
                key={id}
                onMouseEnter={() => onHoverNode(id)}
                onMouseLeave={() => onHoverNode(null)}
                onClick={() => onSelectNode(id)}
                onDoubleClick={() => {
                  onSelectNode(id);
                  // Double click auto-centers and expands
                  if (hasChildren && !isExpanded) {
                    onToggleExpand(id);
                  }
                }}
                className={`node-card absolute w-[210px] h-[70px] rounded-xl border flex flex-col justify-between p-2.5 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-blue-500/5 ${bg} ${border} ${
                  isSelected 
                    ? "ring-2 ring-blue-500 scale-[1.02] shadow-[0_0_15px_rgba(59,130,246,0.3)]" 
                    : isHovered 
                    ? "ring-1 ring-blue-400 scale-[1.01]" 
                    : ""
                } ${
                  isDimmed ? "opacity-35 hover:opacity-100" : "opacity-100"
                } ${
                  isDirectMatch ? "ring-2 ring-amber-500 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.35)] scale-[1.01]" : ""
                }`}
                style={{
                  left: pos.x,
                  top: pos.y,
                }}
              >
                {/* Golden MATCH badge on search/filter matching nodes */}
                {isDirectMatch && (
                  <div className="absolute -top-1.5 -right-1.5 bg-amber-500 text-slate-950 font-mono font-black text-[8px] px-1 py-0.2 rounded shadow-md border border-amber-400 select-none animate-pulse z-40">
                    MATCH
                  </div>
                )}

                {/* Input Connection Handle (Port) on Left */}
                {id !== rootId && (
                  <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#0A0A0B] border-2 border-blue-400 pointer-events-none flex items-center justify-center">
                    <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                  </div>
                )}

                {/* Left side node details */}
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-lg border flex items-center justify-center ${accent}`}>
                    {getTagIcon(node.tagName)}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11px] font-mono font-bold text-gray-100 flex items-center gap-1">
                      {node.tagName}
                      {node.componentBoundary && (
                        <span className="text-[8px] px-1 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-400 leading-none">
                          <Layers className="w-1.5 h-1.5 inline mr-0.5" />
                          {node.componentBoundary}
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400 truncate pr-2">
                      {subLabel}
                    </span>
                  </div>
                </div>

                {/* Node Status/Tag Preview footer inside */}
                <div className="text-[8px] font-mono text-gray-500 truncate bg-[#0F0F12] px-1.5 py-0.5 rounded border border-[#2A2A2F]/60">
                  {node.textContent ? `text: "${node.textContent.substring(0, 20)}"` : `children: ${node.children.length}`}
                </div>

                {/* Output Connection Handle (Port) + Collapse Toggler on Right */}
                {hasChildren && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleExpand(id);
                    }}
                    title={isExpanded ? "Collapse children" : "Expand children"}
                    className={`absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#0F0F12] hover:bg-[#18181B] border border-blue-500/80 flex items-center justify-center shadow-lg hover:border-blue-400 cursor-pointer transition-transform z-10 ${isExpanded ? "rotate-180" : ""}`}
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
