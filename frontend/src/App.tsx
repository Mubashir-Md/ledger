import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/layout";
import { Ledger } from "./pages/ledger";
import { Commitments } from "./pages/commitments";
import { Reflections } from "./pages/reflections";
import { Settings } from "./pages/settings";
import { MemoryGraph } from "./pages/memory-graph";

function Placeholder({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center h-full">
      <h1 className="text-muted text-xl font-medium tracking-wide">{title}</h1>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Ledger />} />
        <Route path="commitments" element={<Commitments />} />
        <Route path="timeline" element={<Placeholder title="Timeline View" />} />
        <Route path="memory" element={<MemoryGraph />} />
        <Route path="reflections" element={<Reflections />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
