import React, { useCallback, useEffect, useRef } from 'react';
import {
  addEdge,
  Background,
  BackgroundVariant,
  Connection,
  Edge,
  Handle,
  Node,
  NodeProps,
  Position,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Download, Maximize2, Plus } from 'lucide-react';
import { ALL_STYLE_TILES } from '../engine/catalog';
import { exportRaster } from '../engine/export';
import { renderFrame } from '../engine/pipeline';
import { applyTileToState, engineState, subscribeEngine, useEngineSelector } from '../engine/store';

function SourceNode({ data }: NodeProps) {
  const sourceName = useEngineSelector((s) => s.sourceName);
  const thumbRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const paint = () => {
      if (!thumbRef.current || !engineState.source) return;
      const ctx = thumbRef.current.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, 180, 180);
      ctx.drawImage(engineState.source, 0, 0, 180, 180);
    };
    paint();
    return subscribeEngine(paint);
  }, []);

  return (
    <div className="fl-node">
      <div className="fl-node__head">
        <span>SOURCE</span>
        <span>{(data.kind as string) || 'Image'}</span>
      </div>
      <div className="fl-node__body">
        <canvas ref={thumbRef} width={180} height={180} style={{ width: '100%', borderRadius: 4, display: 'block' }} />
        <div style={{ marginTop: 8, fontSize: 11, color: 'var(--text-secondary)' }}>{sourceName}</div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function StyleNode({ data }: NodeProps) {
  const mode = useEngineSelector((s) => s.renderMode);
  const fontSize = useEngineSelector((s) => s.fontSize);

  return (
    <div className="fl-node">
      <Handle type="target" position={Position.Left} />
      <div className="fl-node__head">
        <span>STYLE</span>
        <span>{(data.label as string) || mode}</span>
      </div>
      <div className="fl-node__body">
        <select
          value={mode}
          style={{ width: '100%', marginBottom: 8 }}
          onChange={(e) => {
            const tile = ALL_STYLE_TILES.find((t) => t.mode === e.target.value);
            if (tile) applyTileToState(tile);
          }}
        >
          {ALL_STYLE_TILES.map((t) => (
            <option key={t.id ?? t.mode} value={t.mode}>
              {t.label}
            </option>
          ))}
        </select>
        <div className="control-top" style={{ marginBottom: 4 }}>
          <span>Size</span>
          <span className="control-val">{fontSize}</span>
        </div>
        <input
          type="range"
          className="nodrag"
          min={4}
          max={48}
          value={fontSize}
          onChange={(e) => {
            import('../engine/store').then(({ updateEngine }) =>
              updateEngine({ fontSize: parseFloat(e.target.value) }),
            );
          }}
        />
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function OutputNode() {
  const outRef = useRef<HTMLCanvasElement | null>(null);
  const w = useEngineSelector((s) => s.sourceW);
  const h = useEngineSelector((s) => s.sourceH);

  useEffect(() => {
    const paint = () => {
      if (!outRef.current || !engineState.source) return;
      renderFrame(engineState, outRef.current, performance.now(), false);
    };
    paint();
    return subscribeEngine(paint);
  }, []);

  return (
    <div className="fl-node">
      <Handle type="target" position={Position.Left} />
      <div className="fl-node__head">
        <span>OUTPUT</span>
        <span>
          {w} × {h}
        </span>
      </div>
      <div className="fl-node__body">
        <canvas
          ref={outRef}
          width={220}
          height={220}
          style={{ width: 220, height: 220, objectFit: 'contain', borderRadius: 4, background: '#050508' }}
        />
      </div>
    </div>
  );
}

const nodeTypes = {
  sourceNode: SourceNode,
  styleNode: StyleNode,
  outputNode: OutputNode,
};

const INITIAL_NODES: Node[] = [
  { id: 'src-1', type: 'sourceNode', position: { x: 80, y: 140 }, data: { kind: 'Image' } },
  { id: 'style-1', type: 'styleNode', position: { x: 400, y: 140 }, data: { label: 'Characters' } },
  { id: 'out-1', type: 'outputNode', position: { x: 740, y: 120 }, data: {} },
];

const INITIAL_EDGES: Edge[] = [
  { id: 'e-src-style', source: 'src-1', target: 'style-1', animated: true },
  { id: 'e-style-out', source: 'style-1', target: 'out-1', animated: true },
];

export const FlowWorkspace: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(INITIAL_EDGES);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges],
  );

  const addStyleNode = () => {
    const id = `style-${Date.now()}`;
    setNodes((nds) => [
      ...nds,
      {
        id,
        type: 'styleNode',
        position: { x: 380 + Math.random() * 80, y: 260 + Math.random() * 80 },
        data: { label: 'Effect' },
      },
    ]);
  };

  return (
    <div className="flow-wrapper">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        colorMode="dark"
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#262630" />
      </ReactFlow>

      <div className="bottom-dock">
        <button type="button" className="dock-btn" onClick={addStyleNode}>
          <Plus size={14} />
          <span>Add node</span>
        </button>
        <button type="button" className="dock-btn">
          <Maximize2 size={14} />
          <span>Fit content</span>
        </button>
        <button type="button" className="dock-btn primary" onClick={() => exportRaster('png', 2)}>
          <Download size={14} />
          <span>Export</span>
        </button>
      </div>
    </div>
  );
};
