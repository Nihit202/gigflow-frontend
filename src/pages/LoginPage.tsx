import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Zap, ArrowRight } from 'lucide-react';
import { authApi } from '@/api/auth';
import { useAuthStore } from '@/store/authStore';
import { useThemeStore } from '@/store/themeStore';
import { cn } from '@/utils';
import toast from 'react-hot-toast';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password required'),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const { isDark, toggle } = useThemeStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await authApi.login(data);
      if (res.data) {
        setAuth(res.data.user, res.data.accessToken, res.data.refreshToken);
        toast.success(`Welcome back, ${res.data.user.name}!`);
        navigate('/dashboard');
      }
    } catch {
      toast.error('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink-50 dark:bg-[#141210] flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex w-1/2 bg-ink-950 dark:bg-ink-900 relative overflow-hidden flex-col justify-between p-12">
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Gold accent circle */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl" />

        <div className="relative">
          <div className="w-10 h-10 bg-gold-400 rounded-xl flex items-center justify-center mb-10">
            <Zap size={20} className="text-ink-950" />
          </div>
          <h1 className="font-display text-5xl font-bold text-white leading-[1.1] mb-4">
            Close more.<br />
            <span className="text-gold-400">Track smarter.</span>
          </h1>
          <p className="text-ink-400 text-lg leading-relaxed max-w-sm">
            GigFlow brings clarity to your pipeline — from first contact to closed deal.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Leads tracked', value: '12,400+' },
              { label: 'Conversion rate', value: '34%' },
              { label: 'Teams using', value: '200+' },
            ].map((stat) => (
              <div key={stat.label} className="border border-ink-800 rounded-xl p-4">
                <p className="font-display text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-ink-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <button
          onClick={toggle}
          className="absolute top-6 right-6 btn-ghost p-2 rounded-xl"
        >
          <span className="text-lg">{isDark ? '☀️' : '🌙'}</span>
        </button>

        <div className="w-full max-w-sm animate-fade-up">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-ink-950 dark:bg-gold-400 rounded-lg flex items-center justify-center">
              <Zap size={16} className="text-white dark:text-ink-950" />
            </div>
            <span className="font-display text-xl font-semibold text-ink-950 dark:text-ink-50">
              GigFlow
            </span>
          </div>

          <h2 className="font-display text-3xl font-bold text-ink-950 dark:text-ink-50 mb-1">
            Sign in
          </h2>
          <p className="text-ink-500 dark:text-ink-400 text-sm mb-8">
            Welcome back to your pipeline
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="label">Email</label>
              <input
                {...register('email')}
                type="email"
                className={cn('input', errors.email && 'border-crimson-400 focus:ring-crimson-300')}
                placeholder="you@company.com"
                autoComplete="email"
              />
              {errors.email && (
                <p className="text-xs text-crimson-600 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPass ? 'text' : 'password'}
                  className={cn(
                    'input pr-10',
                    errors.password && 'border-crimson-400 focus:ring-crimson-300'
                  )}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-crimson-600 mt-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center mt-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign in <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-ink-500 dark:text-ink-400 mt-6">
            No account?{' '}
            <Link
              to="/register"
              className="text-ink-900 dark:text-gold-400 font-medium hover:underline underline-offset-2"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
