import { useEffect, useState, useCallback } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { EventService, CommitmentService, ReflectionService } from '../services';
import { useTheme } from '../components/theme-provider';

export function MemoryGraph() {
  const { theme } = useTheme();
  const [nodes, setNodes, onNodesChange] = useNodesState<any>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  const onConnect = useCallback((params: any) => setEdges((eds: any) => addEdge(params, eds)), [setEdges]);

  useEffect(() => {
    async function fetchMemoryData() {
      setIsLoading(true);
      try {
        const [events, commitments, reflections] = await Promise.all([
          EventService.getEvents(),
          CommitmentService.getCommitments(),
          ReflectionService.getReflections()
        ]);

        const newNodes: any[] = [];
        const newEdges: any[] = [];

        // Center Identity Node
        newNodes.push({
          id: 'identity',
          position: { x: 400, y: 300 },
          data: { label: 'My Identity' },
          style: { background: '#2563eb', color: '#fff', borderRadius: '100%', width: 100, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }
        });

        // Add Commitments (Living Memory)
        commitments.forEach((commit: any, i: number) => {
          const x = 100 + (i * 150);
          newNodes.push({
            id: `commit-${commit.id}`,
            position: { x, y: 100 },
            data: { label: commit.title },
            style: { background: '#10b981', color: '#fff' }
          });
          newEdges.push({ id: `e-id-commit-${commit.id}`, source: 'identity', target: `commit-${commit.id}`, animated: true });
        });

        // Add Events (Episodic Memory)
        events.slice(0, 10).forEach((event: any, i: number) => {
          const x = 100 + (i * 150);
          newNodes.push({
            id: `event-${event.id}`,
            position: { x, y: 500 },
            data: { label: event.rawText.substring(0, 20) + '...' },
            style: { background: '#f59e0b', color: '#fff', fontSize: '10px' }
          });
          newEdges.push({ id: `e-id-event-${event.id}`, source: 'identity', target: `event-${event.id}` });
        });

        // Add Reflections (Synthesized Memory)
        reflections.forEach((ref: any, i: number) => {
          const y = 200 + (i * 150);
          newNodes.push({
            id: `ref-${ref.id}`,
            position: { x: 700, y },
            data: { label: ref.title },
            style: { background: '#8b5cf6', color: '#fff' }
          });
          newEdges.push({ id: `e-id-ref-${ref.id}`, source: 'identity', target: `ref-${ref.id}`, animated: true });
        });

        setNodes(newNodes);
        setEdges(newEdges);
      } catch (error) {
        console.error("Failed to fetch graph data:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchMemoryData();
  }, [setNodes, setEdges]);

  if (isLoading) {
    return <div className="flex items-center justify-center h-full text-secondary">Loading memory graph...</div>;
  }

  return (
    <div className="h-full w-full bg-background rounded-card overflow-hidden border border-border">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        colorMode={theme === 'dark' ? 'dark' : 'light'}
        fitView
      >
        <Controls />
        <MiniMap />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
    </div>
  );
}
