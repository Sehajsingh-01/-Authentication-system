import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  LogOut,
  User,
  Shield,
  Clock,
  Key,
  ChevronRight,
  CheckCircle,
  Bell,
  Settings,
  Activity,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getProfile } from '../api/auth';
import Spinner from '../components/Spinner';

function formatDate(iso?: string) {
  if (!iso) return 'N/A';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(iso));
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export default function DashboardPage() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [profileLoading, setProfileLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [lastLogin] = useState(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));

  useEffect(() => {
    async function fetchProfile() {
      if (!token) return;
      try {
        await getProfile(token);
      } catch {
        toast.error('Your session has expired. Please log in again.');
        logout();
        navigate('/login');
      } finally {
        setProfileLoading(false);
      }
    }
    fetchProfile();
  }, [token]);

  function handleLogout() {
    setLoggingOut(true);
    setTimeout(() => {
      logout();
      toast.success('You\'ve been logged out. See you soon! 👋');
      navigate('/login');
    }, 600);
  }

  if (profileLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Spinner size="md" color="text-violet-600" />
          <p className="text-gray-500 text-sm">Loading your profile...</p>
        </div>
      </div>
    );
  }

  const stats = [
    {
      label: 'Account Status',
      value: 'Active',
      icon: <CheckCircle size={18} className="text-green-500" />,
      bg: 'bg-green-50',
      textColor: 'text-green-700',
    },
    {
      label: 'Last Login',
      value: `Today at ${lastLogin}`,
      icon: <Clock size={18} className="text-blue-500" />,
      bg: 'bg-blue-50',
      textColor: 'text-blue-700',
    },
    {
      label: 'Security',
      value: 'JWT Protected',
      icon: <Shield size={18} className="text-violet-500" />,
      bg: 'bg-violet-50',
      textColor: 'text-violet-700',
    },
    {
      label: 'Member Since',
      value: formatDate(user?.createdAt),
      icon: <Key size={18} className="text-orange-500" />,
      bg: 'bg-orange-50',
      textColor: 'text-orange-700',
    },
  ];

  const quickActions = [
    { label: 'Edit Profile', desc: 'Update your name and email', icon: <User size={18} /> },
    { label: 'Notifications', desc: 'Manage your alerts', icon: <Bell size={18} /> },
    { label: 'Activity Log', desc: 'View recent account activity', icon: <Activity size={18} /> },
    { label: 'Security Settings', desc: 'Password and 2FA options', icon: <Settings size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
            <span className="text-gray-800 font-semibold">AuthFlow</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-7 h-7 bg-violet-100 rounded-full flex items-center justify-center">
                <span className="text-violet-700 font-semibold text-xs">
                  {user?.name ? getInitials(user.name) : 'U'}
                </span>
              </div>
              <span className="text-gray-700 text-sm font-medium">{user?.name}</span>
            </div>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-500 border border-gray-200 hover:border-red-200 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer disabled:opacity-50"
            >
              {loggingOut ? (
                <Spinner size="sm" color="text-red-400" />
              ) : (
                <LogOut size={15} />
              )}
              <span>Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        {/* Welcome header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-md">
            <span className="text-white text-2xl font-bold">
              {user?.name ? getInitials(user.name) : 'U'}
            </span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Hey, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">
              You're logged in and everything looks good.
            </p>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-sm transition-shadow"
            >
              <div className={`w-9 h-9 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                {stat.icon}
              </div>
              <p className="text-xs text-gray-400 font-medium mb-1">{stat.label}</p>
              <p className={`text-sm font-semibold ${stat.textColor}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Profile info card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Account Details</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center">
                  <User size={15} className="text-gray-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Full Name</p>
                  <p className="text-sm font-medium text-gray-800">{user?.name}</p>
                </div>
              </div>
              <span className="text-xs text-violet-500 font-medium cursor-pointer hover:text-violet-700">Edit</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500 text-xs">@</span>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Email Address</p>
                  <p className="text-sm font-medium text-gray-800">{user?.email}</p>
                </div>
              </div>
              <span className="px-2 py-0.5 bg-green-50 text-green-600 text-xs rounded-full font-medium">Verified</span>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center">
                  <Key size={15} className="text-gray-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">User ID</p>
                  <p className="text-sm font-mono text-gray-600 truncate max-w-48">{user?.id}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => toast('Coming soon!', { icon: '🚧' })}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 text-left transition-colors group cursor-pointer w-full"
              >
                <div className="w-9 h-9 bg-gray-100 group-hover:bg-violet-100 rounded-xl flex items-center justify-center text-gray-500 group-hover:text-violet-600 transition-colors flex-shrink-0">
                  {action.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{action.label}</p>
                  <p className="text-xs text-gray-400">{action.desc}</p>
                </div>
                <ChevronRight size={15} className="text-gray-300 group-hover:text-violet-400 flex-shrink-0 transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* JWT note */}
        <div className="bg-violet-50 border border-violet-100 rounded-2xl p-5 flex gap-4">
          <div className="w-9 h-9 bg-violet-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Shield size={18} className="text-violet-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-violet-800">Protected Route</p>
            <p className="text-xs text-violet-600 mt-1 leading-relaxed">
              This page is protected by a JWT token stored in localStorage.
              Only authenticated users can access it. If your token expires or is removed,
              you'll be redirected back to the login page automatically.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
