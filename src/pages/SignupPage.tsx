import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { registerUser } from '../api/auth';
import { validateRegisterForm, getPasswordStrength } from '../utils/validation';
import type { ValidationErrors } from '../types';
import InputField from '../components/InputField';
import Spinner from '../components/Spinner';

export default function SignupPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const strength = getPasswordStrength(form.password);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validateRegisterForm(
      form.name,
      form.email,
      form.password,
      form.confirmPassword
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const res = await registerUser({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      if (res.token && res.user) {
        login(res.token, res.user);
        toast.success(`Welcome, ${res.user.name.split(' ')[0]}! Your account is ready 🎉`);
        navigate('/dashboard');
      }
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Something went wrong. Please try again.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-violet-500 to-purple-600 flex-col justify-between p-12">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-violet-600 font-bold text-sm">A</span>
            </div>
            <span className="text-white font-semibold text-lg">AuthFlow</span>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <h2 className="text-4xl font-bold text-white leading-tight">
              Start for free,<br />no credit card needed.
            </h2>
            <p className="text-violet-200 text-lg">
              Create your account and get started in under a minute.
            </p>
          </div>

          {/* Feature list */}
          <div className="space-y-3">
            {[
              { emoji: '🔒', text: 'Your data is encrypted end-to-end' },
              { emoji: '⚡', text: 'Instant access after signup' },
              { emoji: '🌍', text: 'Access from anywhere, any device' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <span className="text-xl">{item.emoji}</span>
                <span className="text-violet-100 text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-violet-300 text-xs">
          © 2024 AuthFlow. All rights reserved.
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-gray-50 overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-gray-800 font-semibold text-lg">AuthFlow</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>
            <p className="text-gray-500 mt-1 text-sm">
              Already have one?{' '}
              <Link to="/login" className="text-violet-600 hover:text-violet-700 font-medium transition-colors">
                Sign in
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField
              label="Full name"
              name="name"
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
              icon={<User size={16} />}
              autoComplete="name"
            />

            <InputField
              label="Email address"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
              icon={<Mail size={16} />}
              autoComplete="email"
            />

            <div className="space-y-2">
              <InputField
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Min 8 characters"
                value={form.password}
                onChange={handleChange}
                error={errors.password}
                icon={<Lock size={16} />}
                rightIcon={
                  <span onClick={() => setShowPassword((p) => !p)}>
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </span>
                }
                autoComplete="new-password"
              />

              {/* Password strength meter */}
              {form.password && (
                <div className="space-y-1">
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full strength-bar ${strength.color} ${strength.width}`}
                    />
                  </div>
                  <p className="text-xs text-gray-500 flex justify-between">
                    <span>Password strength</span>
                    <span
                      className={`font-medium ${
                        strength.score <= 1
                          ? 'text-red-500'
                          : strength.score === 2
                          ? 'text-yellow-500'
                          : strength.score === 3
                          ? 'text-blue-500'
                          : 'text-green-600'
                      }`}
                    >
                      {strength.label}
                    </span>
                  </p>
                </div>
              )}
            </div>

            <InputField
              label="Confirm password"
              name="confirmPassword"
              type={showConfirm ? 'text' : 'password'}
              placeholder="Repeat your password"
              value={form.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              icon={<Lock size={16} />}
              rightIcon={
                <span onClick={() => setShowConfirm((p) => !p)}>
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </span>
              }
              autoComplete="new-password"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-150 flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Spinner size="sm" />
                  Creating account...
                </>
              ) : (
                'Create account'
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-center text-xs text-gray-400">
              By creating an account, you agree to our{' '}
              <span className="text-gray-500 cursor-pointer underline underline-offset-2">Terms</span>{' '}
              and{' '}
              <span className="text-gray-500 cursor-pointer underline underline-offset-2">Privacy Policy</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
