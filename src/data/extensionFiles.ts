import { ExtensionFile } from "../types";

export const extensionFiles: ExtensionFile[] = [
  {
    name: "manifest.json",
    language: "json",
    description: "The core extension manifest file declaring permissions, content scripts, and DevTools panel integrations.",
    content: `{
  "manifest_version": 3,
  "name": "DOM Flow - Real-time Hierarchy & Style Inspector",
  "version": "1.0.0",
  "description": "Visualize your webpage DOM tree as an interactive infinite canvas of nodes and edges, highlight component boundaries, and audit inactive or overridden CSS in real time.",
  "permissions": [
    "activeTab",
    "scripting",
    "storage"
  ],
  "background": {
    "service_worker": "background.js"
  },
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content.js"],
      "run_at": "document_end"
    }
  ],
  "devtools_page": "devtools.html",
  "action": {
    "default_popup": "popup.html",
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    }
  },
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  }
}`
  },
  {
    name: "background.js",
    language: "javascript",
    description: "The service worker coordinating messages between the DevTools page, popup dashboard, and active content scripts.",
    content: `// Background Service Worker for DOM Flow Extension
const connections = {};

chrome.runtime.onConnect.addListener((port) => {
  const extensionListener = (message, sender, sendResponse) => {
    // Register connections by tab ID
    if (message.name === "init") {
      connections[message.tabId] = port;
      return;
    }

    // Forward messages from devtools to content script of the tab
    if (message.tabId) {
      chrome.tabs.sendMessage(message.tabId, message);
    }
  };

  port.onMessage.addListener(extensionListener);

  port.onDisconnect.addListener((port) => {
    port.onMessage.removeListener(extensionListener);

    const tabs = Object.keys(connections);
    for (let i = 0, len = tabs.length; i < len; i++) {
      if (connections[tabs[i]] === port) {
        delete connections[tabs[i]];
        break;
      }
    }
  });
});

// Receive messages from content scripts and forward to the corresponding devtools connection
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (sender.tab) {
    const tabId = sender.tab.id;
    if (connections[tabId]) {
      connections[tabId].postMessage(request);
    }
  }
  return true;
});`
  },
  {
    name: "content.js",
    language: "javascript",
    description: "Injected content script that tracks user hover movements, highlights element boundaries with overlays, and extracts live computed style audits.",
    content: `// Content Script: Listens for inspect triggers and tracks elements
let activeOverlay = null;
let hoveredElement = null;

// Initialize overlay container
function createOverlay() {
  if (activeOverlay) return activeOverlay;
  
  const div = document.createElement("div");
  div.id = "dom-flow-boundary-overlay";
  div.style.position = "absolute";
  div.style.pointerEvents = "none";
  div.style.border = "2px dashed #4f46e5";
  div.style.backgroundColor = "rgba(79, 70, 229, 0.08)";
  div.style.zIndex = "100000000";
  div.style.transition = "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)";
  
  // Tag Label overlay
  const label = document.createElement("div");
  label.id = "dom-flow-overlay-label";
  label.style.position = "absolute";
  label.style.top = "-24px";
  label.style.left = "-2px";
  label.style.backgroundColor = "#4f46e5";
  label.style.color = "white";
  label.style.fontSize = "10px";
  label.style.fontFamily = "monospace";
  label.style.padding = "2px 6px";
  label.style.borderRadius = "3px";
  label.style.whiteSpace = "nowrap";
  
  div.appendChild(label);
  document.body.appendChild(div);
  activeOverlay = div;
  return div;
}

// Map real element to simplified node schema
function serializeElement(el, parentId = null) {
  if (!el) return null;
  
  const id = el.getAttribute("data-df-id") || Math.random().toString(36).substring(2, 9);
  el.setAttribute("data-df-id", id);
  
  const classes = Array.from(el.classList);
  const attrs = {};
  for (const attr of el.attributes) {
    attrs[attr.name] = attr.value;
  }
  
  // Extract CSS variables and style properties
  const computed = window.getComputedStyle(el);
  const computedStyles = {};
  // Track specific layout styles
  const stylesToExtract = [
    "display", "position", "flex-direction", "grid-template-columns", "justify-content", 
    "align-items", "gap", "padding", "margin", "width", "height", "background-color", "color", "z-index"
  ];
  
  stylesToExtract.forEach(prop => {
    computedStyles[prop] = computed.getPropertyValue(prop);
  });
  
  // Detect implicit frameworks / component boundaries
  let boundary = null;
  if (el.tagName.startsWith("DF-") || el.getAttribute("data-component") || classes.some(c => c.includes("component-"))) {
    boundary = el.getAttribute("data-component") || el.tagName;
  }

  return {
    id,
    tagName: el.tagName,
    idAttribute: el.id || "",
    classes,
    attributes: attrs,
    parentId,
    children: [], // will be filled by parsing children
    textContent: el.childNodes.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE ? el.textContent.trim() : "",
    computedStyles,
    componentBoundary: boundary
  };
}

// Generate full DOM map from selected node downwards
function buildDOMTree(rootEl, parentId = null, nodesMap = {}) {
  const node = serializeElement(rootEl, parentId);
  if (!node) return nodesMap;
  
  nodesMap[node.id] = node;
  
  Array.from(rootEl.children).forEach(child => {
    const childNode = serializeElement(child, node.id);
    if (childNode) {
      node.children.push(childNode.id);
      buildDOMTree(child, node.id, nodesMap);
    }
  });
  
  return nodesMap;
}

// Highlight hover targets
document.addEventListener("mouseover", (e) => {
  e.stopPropagation();
  const el = e.target;
  if (el.id === "dom-flow-boundary-overlay" || el.closest("#dom-flow-boundary-overlay")) return;
  
  hoveredElement = el;
  const overlay = createOverlay();
  const rect = el.getBoundingClientRect();
  
  overlay.style.top = \`\${rect.top + window.scrollY}px\`;
  overlay.style.left = \`\${rect.left + window.scrollX}px\`;
  overlay.style.width = \`\${rect.width}px\`;
  overlay.style.height = \`\${rect.height}px\`;
  overlay.style.display = "block";
  
  const idStr = el.id ? \`#\${el.id}\` : "";
  const classStr = el.className && typeof el.className === "string" ? \`.\${el.className.split(" ").slice(0, 2).join(".")}\` : "";
  const label = overlay.querySelector("#dom-flow-overlay-label");
  if (label) {
    label.textContent = \`\${el.tagName.toLowerCase()}\${idStr}\${classStr} (\${Math.round(rect.width)}x\${Math.round(rect.height)}px)\`;
  }
  
  // Send hover notification to extension panel
  chrome.runtime.sendMessage({
    type: "HOVERED_NODE",
    nodeId: el.getAttribute("data-df-id") || null,
    tagName: el.tagName
  });
});

document.addEventListener("mouseout", () => {
  if (activeOverlay) {
    activeOverlay.style.display = "none";
  }
});

// Click selection to load full tree
document.addEventListener("click", (e) => {
  if (e.target.closest("#dom-flow-boundary-overlay")) return;
  e.preventDefault();
  e.stopPropagation();
  
  const target = e.target;
  const nodesMap = buildDOMTree(target);
  const targetId = target.getAttribute("data-df-id");
  
  chrome.runtime.sendMessage({
    type: "ELEMENT_SELECTED",
    selectedNodeId: targetId,
    nodes: nodesMap
  });
});`
  },
  {
    name: "devtools.html",
    language: "html",
    description: "The intermediate devtools.html loading page required to mount custom sidebars or tabs in Chrome DevTools.",
    content: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
</head>
<body>
  <script src="devtools.js"></script>
</body>
</html>`
  },
  {
    name: "devtools.js",
    language: "javascript",
    description: "Chrome DevTools hook script creating the 'DOM Flow' panel inside Chrome's development drawer.",
    content: `// Create DevTools Panel named "DOM Flow"
chrome.devtools.panels.create(
  "DOM Flow",
  "icons/icon16.png",
  "panel.html",
  (panel) => {
    // DevTools panel created!
    panel.onShown.addListener((panelWindow) => {
      // Panel displayed, can query the active inspected page context
    });
  }
);`
  },
  {
    name: "panel.html",
    language: "html",
    description: "DevTools UI markup providing panels for the n8n infinite canvas tree visualization and the CSS overrides table.",
    content: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>DOM Flow DevTools Panel</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #0f172a;
      color: #cbd5e1;
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      height: 100vh;
      overflow: hidden;
    }
    #canvas-container {
      flex: 1;
      position: relative;
      cursor: grab;
      overflow: hidden;
    }
    #inspector-panel {
      width: 320px;
      border-left: 1px solid #334155;
      background-color: #1e293b;
      display: flex;
      flex-direction: column;
    }
    .panel-header {
      padding: 12px;
      border-bottom: 1px solid #334155;
      font-weight: 600;
      color: #f1f5f9;
    }
    .style-row {
      display: flex;
      justify-content: space-between;
      padding: 6px 12px;
      font-size: 12px;
      font-family: monospace;
    }
    .style-row.overridden {
      text-decoration: line-through;
      color: #64748b;
      opacity: 0.6;
    }
  </style>
</head>
<body>
  <div id="canvas-container">
    <!-- SVG Canvas drawn dynamically by panel.js -->
    <svg id="canvas-svg" style="width:100%; height:100%;"></svg>
  </div>
  <div id="inspector-panel">
    <div class="panel-header">CSS Audit & Attributes</div>
    <div id="styles-list"></div>
  </div>
  <script src="panel.js"></script>
</body>
</html>`
  }
];
