import { useState, type ReactNode, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { AlgoVerseLogo } from '../../components/brand/AlgoVerseLogo';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../services/api/apiClient';

function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-6 sm:p-8 space-y-6">
        <div className="space-y-2 text-center">
          <div className="flex justify-center">
            <AlgoVerseLogo size="md" />
          </div>
          <h1 className="text-xl font-bold tracking-tight pt-2">{title}</h1>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">{subtitle}</p>
        </div>
        {children}
      </Card>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to continue your DSA journey">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-xs text-red-500 text-center">{error}</p>}
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-xs text-[#3B82F6] hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Signing in...' : 'Log in'}
        </Button>
      </form>
      <p className="text-xs text-center text-[#737373] dark:text-[#A3A3A3]">
        Don’t have an account?{' '}
        <Link to="/signup" className="text-black dark:text-white font-medium hover:underline">
          Sign up
        </Link>
      </p>
    </AuthShell>
  );
}

export function SignupPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setSubmitting(true);
    try {
      await register({ fullName, email, password, confirmPassword, acceptTerms });
      navigate('/login');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell title="Create your account" subtitle="Start learning, coding, and visualizing">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-xs text-red-500 text-center">{error}</p>}
        <Input label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Aarav Mehta" required />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 8 chars, upper, lower, number" required />
        <Input label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" required />
        <label className="flex items-center gap-2 text-xs text-[#737373] dark:text-[#A3A3A3]">
          <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} required />
          <span>I accept the Terms and Conditions</span>
        </label>
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>
      <p className="text-xs text-center text-[#737373] dark:text-[#A3A3A3]">
        Already have an account?{' '}
        <Link to="/login" className="text-black dark:text-white font-medium hover:underline">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiClient.post('/auth/forgot-password', { email });
      setMessage(res.data.message);
    } catch (err: unknown) {
      setMessage(err instanceof Error ? err.message : 'Request failed');
    }
  };

  return (
    <AuthShell title="Reset your password" subtitle="Enter your email to receive a reset link">
      <form onSubmit={handleSubmit} className="space-y-4">
        {message && <p className="text-xs text-[#3B82F6] text-center">{message}</p>}
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
        <Button type="submit" className="w-full">Send Reset Link</Button>
      </form>
      <p className="text-xs text-center">
        <Link to="/login" className="text-[#3B82F6] hover:underline">Back to login</Link>
      </p>
    </AuthShell>
  );
}

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiClient.post('/auth/reset-password', { token, password, confirmPassword });
      setMessage(res.data.message);
    } catch (err: unknown) {
      setMessage(err instanceof Error ? err.message : 'Reset failed');
    }
  };

  return (
    <AuthShell title="Set new password" subtitle="Choose a strong password for your account">
      <form onSubmit={handleSubmit} className="space-y-4">
        {message && <p className="text-xs text-[#3B82F6] text-center">{message}</p>}
        <Input label="New Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
        <Input label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" required />
        <Button type="submit" className="w-full">Update Password</Button>
      </form>
    </AuthShell>
  );
}

export function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [status, setStatus] = useState('Click below to verify your email.');

  const handleVerify = async () => {
    try {
      const res = await apiClient.post('/auth/verify-email', { token });
      setStatus(res.data.message);
    } catch (err: unknown) {
      setStatus(err instanceof Error ? err.message : 'Verification failed');
    }
  };

  return (
    <AuthShell title="Verify Email" subtitle="Confirm your AlgoVerse email address">
      <p className="text-xs text-center text-[#737373] dark:text-[#A3A3A3]">{status}</p>
      <Button onClick={handleVerify} className="w-full" disabled={!token}>
        Verify Email
      </Button>
    </AuthShell>
  );
}
