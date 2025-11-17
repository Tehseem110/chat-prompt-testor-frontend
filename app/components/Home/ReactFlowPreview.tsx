// "use client";
// import { useState, useCallback } from "react";
// import {
//   ReactFlow,
//   applyNodeChanges,
//   applyEdgeChanges,
//   addEdge,
//   MiniMap,
//   Controls,
//   Background,
// } from "@xyflow/react";
// import "@xyflow/react/dist/style.css";

// const initialNodes = [
//   {
//     id: "p1",
//     position: { x: 0, y: 0 },
//     data: { label: "Prompt 1" },
//     style: { width: 120 },
//   },
//   {
//     id: "p2",
//     position: { x: 0, y: 120 },
//     data: { label: "Prompt 2" },
//     style: { width: 120 },
//   },
//   {
//     id: "chatbot",
//     position: { x: 340, y: 60 },
//     data: { label: "Chatbot" },
//     style: { width: 120 },
//   },
// ];

// export default function ReactFlowPreview() {
//   const [nodes, setNodes] = useState(initialNodes);
//   const [edges, setEdges] = useState([]);

//   const onNodesChange = useCallback(
//     (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
//     []
//   );
//   const onEdgesChange = useCallback(
//     (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
//     []
//   );
//   const onConnect = useCallback((params) => {
//     // Whenever a new connection is made,
//     // keep only the latest edge (from any left node to the right/target node)
//     setEdges([
//       {
//         ...params,
//         id: `${params.source}-${params.target}`,
//       },
//     ]);
//   }, []);

//   return (
//     <div style={{ width: "100vw", height: "100vh" }}>
//       <ReactFlow
//         nodes={nodes}
//         edges={edges}
//         onNodesChange={onNodesChange}
//         onEdgesChange={onEdgesChange}
//         onConnect={onConnect}
//         fitView
//       >
//         <MiniMap />
//         <Controls />
//         <Background gap={18} size={1} />
//       </ReactFlow>
//     </div>
//   );
// }
