'use client';

import { useState } from 'react';

export default function Home() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/deai/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      setResult({ error: 'Failed to process' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Essay De-AI Service</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Input Text
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-48 p-4 border rounded-lg"
            placeholder="Paste your text here..."
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading || !text}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'De-AI Text'}
        </button>
      </form>

      {result && (
        <div className="mt-8 p-6 border rounded-lg">
          <h2 className="text-xl font-bold mb-4">Result</h2>
          
          {result.success ? (
            <>
              <p className="mb-2">
                <strong>AI Probability:</strong> {(result.aiProbability * 100).toFixed(1)}%
              </p>
              <div className="mt-4">
                <strong>Processed Text:</strong>
                <p className="mt-2 p-4 bg-gray-50 rounded">{result.processedText}</p>
              </div>
            </>
          ) : (
            <p className="text-red-600">Error: {result.error}</p>
          )}
        </div>
      )}
    </main>
  );
}
