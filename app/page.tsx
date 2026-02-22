"use client";
import { useState } from "react";

export default function Home() {
  const [cols, setCols] = useState(3);
  const [rows, setRows] = useState(3);
  const [gap, setGap] = useState(16);
  const [colTemplate, setColTemplate] = useState("1fr 1fr 1fr");
  const [rowTemplate, setRowTemplate] = useState("1fr 1fr 1fr");

  const updateCols = (n: number) => { setCols(n); setColTemplate(Array(n).fill("1fr").join(" ")); };
  const updateRows = (n: number) => { setRows(n); setRowTemplate(Array(n).fill("1fr").join(" ")); };

  const css = `.container {\n  display: grid;\n  grid-template-columns: ${colTemplate};\n  grid-template-rows: ${rowTemplate};\n  gap: ${gap}px;\n}`;

  const cells = Array.from({ length: cols * rows }, (_, i) => i + 1);

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">📐 CSS Grid Generator</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-gray-400">Columns</label>
              <input type="number" min={1} max={12} value={cols} onChange={(e) => updateCols(Number(e.target.value))} className="w-full bg-gray-800 rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div>
              <label className="text-xs text-gray-400">Rows</label>
              <input type="number" min={1} max={12} value={rows} onChange={(e) => updateRows(Number(e.target.value))} className="w-full bg-gray-800 rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div>
              <label className="text-xs text-gray-400">Gap (px)</label>
              <input type="number" min={0} max={100} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="w-full bg-gray-800 rounded px-3 py-2 text-sm mt-1" />
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-400">Column Template</label>
            <input value={colTemplate} onChange={(e) => setColTemplate(e.target.value)} className="w-full bg-gray-800 rounded px-3 py-2 text-sm font-mono mt-1" />
          </div>
          <div>
            <label className="text-xs text-gray-400">Row Template</label>
            <input value={rowTemplate} onChange={(e) => setRowTemplate(e.target.value)} className="w-full bg-gray-800 rounded px-3 py-2 text-sm font-mono mt-1" />
          </div>
        </div>

        {/* Preview */}
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
          <div className="text-xs text-gray-400 mb-2">Preview</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: colTemplate,
              gridTemplateRows: rowTemplate,
              gap: `${gap}px`,
            }}
          >
            {cells.map((n) => (
              <div key={n} className="bg-blue-500/20 border border-blue-500/40 rounded-lg flex items-center justify-center text-sm font-mono text-blue-400 min-h-[40px]">
                {n}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS Output */}
      <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Generated CSS</span>
          <button onClick={() => { navigator.clipboard.writeText(css); alert("Copied!"); }} className="bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded-lg text-sm">📋 Copy</button>
        </div>
        <pre className="text-sm font-mono text-green-400">{css}</pre>
      </div>
    </main>
  );
}
