import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const firstName = user?.full_name?.split(' ')[0] || 'User';
  const initials = (user?.full_name || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const isStudent = user?.role === 'student';
  const isSetter =
    user?.role === 'exam_setter' || user?.role === 'super_admin';

  return (
    <div className="min-h-screen bg-[#f7f6f2]">
      {/* Top nav */}
      <nav className="bg-white/80 backdrop-blur border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#1e3a5f] flex items-center justify-center text-white">
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <span className="text-lg font-semibold text-[#1e3a5f]">ExamPro</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-[#e8eef5] text-[#1e3a5f] flex items-center justify-center text-sm font-semibold">
                {initials}
              </div>
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium text-gray-800">
                  {user?.full_name}
                </div>
                <div className="text-xs text-gray-500 capitalize">
                  {user?.role === 'exam_setter' ? 'Exam setter' : user?.role}
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 border border-gray-200 rounded-full px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50"
            >
              <span>↗</span> Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-xs font-medium tracking-widest text-gray-400 uppercase">
                Academic workspace
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] leading-tight mb-4">
              Welcome back,{' '}
              <span className="relative inline-block">
                {firstName}
                <span className="absolute left-0 right-0 -bottom-1 h-2 bg-yellow-300/80 -z-10 rounded-sm"></span>
              </span>
            </h1>

            <p className="text-gray-500 text-base mb-6">
              {isStudent
                ? 'Your assessments are ready when you are. Take them with confidence and keep every result easy to understand.'
                : 'Create exams, publish assessments, and review student results from one calm workspace.'}
            </p>

            {/* Role badge (shows real role only) */}
            <div>
              <p className="text-xs font-medium tracking-widest text-gray-400 uppercase mb-2">
                Viewing as
              </p>
              <div className="inline-flex rounded-full bg-white border border-gray-200 p-1">
                {isStudent && (
                  <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-[#1e3a5f] text-white">
                    Student
                  </span>
                )}
                {isSetter && (
                  <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-[#1e3a5f] text-white">
                    Exam setter
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Decorative icons */}
          <div className="hidden lg:flex items-center justify-center relative w-56 h-40">
            <div className="absolute inset-0 bg-yellow-100/60 rounded-full blur-2xl"></div>
            <div className="relative text-6xl opacity-80">📋</div>
            <div className="absolute top-2 right-6 text-4xl opacity-70">📝</div>
            <div className="absolute bottom-4 left-4 text-3xl opacity-60">✏️</div>
            <div className="absolute bottom-2 right-2 text-3xl opacity-50">⏱</div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="mb-3">
          <h2 className="text-lg font-bold text-[#1e3a5f]">Quick actions</h2>
          <p className="text-sm text-gray-500">
            Jump straight back into your workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {/* ===== STUDENT ===== */}
          {isStudent && (
            <>
              <button
                onClick={() => navigate('/student/exams')}
                className="bg-white rounded-2xl p-6 text-left shadow-sm border border-gray-100 hover:shadow-md transition group"
              >
                <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center text-xl mb-4">
                  📋
                </div>
                <h3 className="font-bold text-[#1e3a5f] text-lg mb-1">
                  Available Exams
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  View and take published exams
                </p>
                <span className="text-sm font-medium text-[#1e3a5f] group-hover:underline">
                  Start an exam →
                </span>
              </button>

              <button
                onClick={() => navigate('/student/results')}
                className="bg-white rounded-2xl p-6 text-left shadow-sm border border-gray-100 hover:shadow-md transition group"
              >
                <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center text-xl mb-4">
                  📊
                </div>
                <h3 className="font-bold text-[#1e3a5f] text-lg mb-1">
                  My Results
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  View your past exam scores
                </p>
                <span className="text-sm font-medium text-[#1e3a5f] group-hover:underline">
                  See scores →
                </span>
              </button>
            </>
          )}

          {/* ===== EXAM SETTER / ADMIN ===== */}
          {isSetter && (
            <>
              <button
                onClick={() => navigate('/create-exam')}
                className="bg-white rounded-2xl p-6 text-left shadow-sm border border-gray-100 hover:shadow-md transition group"
              >
                <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center text-xl mb-4">
                  ✏️
                </div>
                <h3 className="font-bold text-[#1e3a5f] text-lg mb-1">
                  Create Exam
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Build a new exam with questions
                </p>
                <span className="text-sm font-medium text-[#1e3a5f] group-hover:underline">
                  Create now →
                </span>
              </button>

              <button
                onClick={() => navigate('/exams')}
                className="bg-white rounded-2xl p-6 text-left shadow-sm border border-gray-100 hover:shadow-md transition group"
              >
                <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center text-xl mb-4">
                  📋
                </div>
                <h3 className="font-bold text-[#1e3a5f] text-lg mb-1">
                  My Exams
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Publish, edit, or manage exams
                </p>
                <span className="text-sm font-medium text-[#1e3a5f] group-hover:underline">
                  Manage exams →
                </span>
              </button>

              <button
                onClick={() => navigate('/results')}
                className="bg-white rounded-2xl p-6 text-left shadow-sm border border-gray-100 hover:shadow-md transition group md:col-span-2"
              >
                <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center text-xl mb-4">
                  📊
                </div>
                <h3 className="font-bold text-[#1e3a5f] text-lg mb-1">
                  All Results
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  View student scores by exam
                </p>
                <span className="text-sm font-medium text-[#1e3a5f] group-hover:underline">
                  Open results →
                </span>
              </button>

              <button
  onClick={() => navigate('/analytics')}
  className="bg-white rounded-2xl p-6 text-left shadow-sm border border-gray-100 hover:shadow-md transition group"
>
  <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center text-xl mb-4">
    📈
  </div>
  <h3 className="font-bold text-[#1e3a5f] text-lg mb-1">Analytics</h3>
  <p className="text-sm text-gray-500 mb-4">
    Charts and stats for all exams
  </p>
  <span className="text-sm font-medium text-[#1e3a5f] group-hover:underline">
    Open analytics →
  </span>
</button>
            </>
          )}
        </div>

        {/* Footer tags */}
        <div className="flex flex-wrap gap-4 text-xs text-gray-400 border-t border-gray-200 pt-6">
          <span>🛡 Private results</span>
          <span>⏱ Timed assessments</span>
          <span>🎓 For learning teams</span>
        </div>
        <p className="text-xs text-gray-400 mt-3">
          ExamPro — a calm workspace for learning teams.
        </p>
      </div>
    </div>
  );
}