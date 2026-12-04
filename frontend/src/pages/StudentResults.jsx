
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function StudentResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = (user?.full_name || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      const res = await api.get('/attempts/my-results');
      setResults(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to load your results.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f6f2]">
      <nav className="bg-white/80 backdrop-blur border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#1e3a5f] flex items-center justify-center text-white text-sm font-bold">
              E
            </div>
            <span className="text-lg font-semibold text-[#1e3a5f]">
              ExamPro
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="text-sm text-gray-600 hover:text-[#1e3a5f]"
            >
              Dashboard
            </button>

            <button
              onClick={() => navigate('/student/exams')}
              className="text-sm text-gray-600 hover:text-[#1e3a5f]"
            >
              Available Exams
            </button>

            <div className="w-9 h-9 rounded-full bg-[#e8eef5] text-[#1e3a5f] flex items-center justify-center text-sm font-semibold">
              {initials}
            </div>

            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="border border-gray-200 rounded-full px-3 py-1.5 text-sm text-gray-600"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <p className="text-xs font-medium tracking-widest text-gray-400 uppercase mb-2">
          Student
        </p>

        <h1 className="text-3xl font-bold text-[#1e3a5f] mb-1">
          My Results
        </h1>

        <p className="text-gray-500 text-sm mb-8">
          View your submitted exams, scores and performance.
        </p>

        {loading && (
          <p className="text-gray-500">Loading your results...</p>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-4 text-sm">
            {error}
          </div>
        )}

        {!loading && !error && results.length === 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
            <div className="text-4xl mb-3">📊</div>
            <p className="text-gray-700 font-medium">
              No results available yet
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Your results will appear here after you submit an exam.
            </p>

            <button
              onClick={() => navigate('/student/exams')}
              className="mt-5 bg-[#1e3a5f] text-white px-5 py-2.5 rounded-xl text-sm"
            >
              View Available Exams
            </button>
          </div>
        )}

        {!loading && results.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((result) => (
              <div
                key={result.attempt_id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
              >
                <div className="flex justify-between items-start gap-3 mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-[#1e3a5f]">
                      {result.exam_title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">
                      Code: {result.exam_code || '—'}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      result.is_passed
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {result.is_passed ? 'Passed' : 'Failed'}
                  </span>
                </div>

                <div className="bg-[#f7f6f2] rounded-xl p-4 mb-4">
                  <p className="text-sm text-gray-500">Your Score</p>
                  <div className="text-3xl font-bold text-[#1e3a5f]">
                    {result.percentage ?? 0}%
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {result.score ?? 0} / {result.total_marks ?? 0} marks
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center mb-4">
                  <div className="bg-green-50 rounded-lg p-2">
                    <p className="font-bold text-green-700">
                      {result.correct ?? 0}
                    </p>
                    <p className="text-xs text-green-600">Correct</p>
                  </div>

                  <div className="bg-red-50 rounded-lg p-2">
                    <p className="font-bold text-red-700">
                      {result.incorrect ?? 0}
                    </p>
                    <p className="text-xs text-red-600">Incorrect</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-2">
                    <p className="font-bold text-gray-700">
                      {result.unanswered ?? 0}
                    </p>
                    <p className="text-xs text-gray-500">Unanswered</p>
                  </div>
                </div>

                <p className="text-xs text-gray-400 mb-4">
                  Submitted:{' '}
                  {result.submitted_at
                    ? new Date(result.submitted_at).toLocaleString()
                    : '—'}
                </p>

                <button
                  onClick={() =>
                    navigate(`/results/${result.attempt_id}`)
                  }
                  className="w-full bg-[#1e3a5f] text-white py-2.5 rounded-xl text-sm font-medium hover:bg-[#162d4a]"
                >
                  View Detailed Result →
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
