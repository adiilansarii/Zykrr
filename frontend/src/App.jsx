import React, { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [message, setMessage] = useState('');
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const fetchTickets = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tickets');
      setTickets(res.data);
    } catch (err) {
      console.error("Failed to fetch");
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await axios.post('http://localhost:5000/api/tickets/analyze', { message });
      setResult(res.data);
      setMessage('');
      fetchTickets();
    } catch (err) {
      setError('Something went wrong. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">Support Ticket AI</h1>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <form onSubmit={handleAnalyze}>
            <label className="block mb-2 font-semibold">Enter Support Ticket Message:</label>
            <textarea
              className="w-full h-32 p-3 border-2 border-gray-300 rounded-md focus:border-blue-500 outline-none"
              placeholder="Example: My payment failed and I need a refund immediately!"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
            <button
              type="submit"
              disabled={loading}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? 'Analyzing...' : 'Analyze Ticket'}
            </button>
          </form>

          {error && <p className="mt-4 text-red-500">{error}</p>}

          {result && (
            <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500">
              <h2 className="font-bold text-lg mb-2">Analysis Result:</h2>
              <div className="grid grid-cols-2 gap-2">
                <p><strong>Category:</strong> {result.category}</p>
                <p><strong>Priority:</strong> <span className={result.priority === 'P0' ? 'text-red-600 font-bold' : ''}>{result.priority}</span></p>
                <p><strong>Confidence:</strong> {result.confidence}</p>
                <p><strong>Signals:</strong> {result.signals.join(', ') || 'None'}</p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Recent Tickets</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border p-2 text-left">Message</th>
                  <th className="border p-2">Category</th>
                  <th className="border p-2">Priority</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((t) => (
                  <tr key={t._id} className="hover:bg-gray-50">
                    <td className="border p-2 max-w-xs truncate">{t.message}</td>
                    <td className="border p-2 text-center">{t.category}</td>
                    <td className={`border p-2 text-center font-semibold ${t.priority === 'P0' ? 'text-red-500' : ''}`}>
                      {t.priority}
                    </td>
                  </tr>
                ))}
                {tickets.length === 0 && (
                  <tr>
                    <td colSpan="3" className="text-center p-4">No tickets analyzed yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;