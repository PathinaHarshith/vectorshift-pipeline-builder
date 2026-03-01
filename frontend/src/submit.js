import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { PipelineResultModal } from './components/Modal';
import { toast } from './components/Toast';
import { PARSE_ENDPOINT } from './utils/constants';

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // ── Validation ────────────────────────────────────────────────────────
  const validate = () => {
    if (nodes.length === 0) {
      toast.warn('Add at least one node before submitting');
      return false;
    }
    if (edges.length === 0) {
      toast.warn('Connect nodes with edges before submitting');
      return false;
    }
    return true;
  };

  // ── Submit ────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await fetch(PARSE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      // Handle HTTP errors
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const msg = errorData?.detail || `Server error (${response.status})`;
        toast.error(msg);
        return;
      }

      const data = await response.json();

      // Validate response shape
      if (
        typeof data.num_nodes !== 'number' ||
        typeof data.num_edges !== 'number' ||
        typeof data.is_dag !== 'boolean'
      ) {
        toast.error('Unexpected response format from server');
        return;
      }

      setResult(data);
      toast.success('Pipeline analyzed successfully');
    } catch (err) {
      // Network / connection failure
      console.error('[Pipeline Submit]', err);
      toast.error('Cannot reach backend — is it running on port 8000?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="submit-bar">
        {/* Pipeline summary pills */}
        <div className="pipeline-stats">
          <span className="stat-pill">{nodes.length} node{nodes.length !== 1 ? 's' : ''}</span>
          <span className="stat-pill">{edges.length} edge{edges.length !== 1 ? 's' : ''}</span>
        </div>

        <button
          className="submit-btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <><span className="spinner" /> Analyzing…</>
          ) : (
            '▶  Submit Pipeline'
          )}
        </button>
      </div>

      {result && (
        <PipelineResultModal result={result} onClose={() => setResult(null)} />
      )}
    </>
  );
};
