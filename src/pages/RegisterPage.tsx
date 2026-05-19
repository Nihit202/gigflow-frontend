import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Zap, ArrowRight } from 'lucide-react';
import { authApi } from '@/api/auth';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/utils';
import toast from 'react-hot-toast';

const schema = z
  .object({
    name: z.string().min(2, 'At least 2 characters'),
    email: z.string().email('Invalid email'),
    password: z
      .string()
      .min(8, 'At least 8 characters')
      .regex(/[A-Z]/, 'Must contain uppercase')
      .regex(/[a-z]/, 'Must contain lowercase')
      .regex(/[0-9]/, 'Must contain a number'),
    confirmPassword: z.string(),
    role: z.enum(['admin', 'sales']),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'sales' },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await authApi.register({
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
      });
      if (res.data) {
        setAuth(res.data.user, res.data.accessToken, res.data.refreshToken);
        toast.success('Account created successfully!');
        navigate('/dashboard');
      }
    } catch {
      toast.error('Registration failed. Email may already be in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink-50 dark:bg-[#141210] flex items-center justify-center p-8">
      <div className="w-full max-w-sm animate-fade-up">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-ink-950 dark:bg-gold-400 rounded-lg flex items-center justify-center">
            <Zap size={16} className="text-white dark:text-ink-950" />
          </div>
          <span className="font-display text-xl font-semibold text-ink-950 dark:text-ink-50">
            GigFlow
          </span>
        </div>

        <h2 className="font-display text-3xl font-bold text-ink-950 dark:text-ink-50 mb-1">
          Create account
        </h2>
        <p className="text-ink-500 dark:text-ink-400 text-sm mb-8">
          Start managing your leads today
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Full name</label>
            <input
              {...register('name')}
              className={cn('input', errors.name && 'border-crimson-400')}
              placeholder="Alex Johnson"
            />
            {errors.name && (
              <p className="text-xs text-crimson-600 mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="label">Email</label>
            <input
              {...register('email')}
              type="email"
              className={cn('input', errors.email && 'border-crimson-400')}
              placeholder="you@company.com"
            />
            {errors.email && (
              <p className="text-xs text-crimson-600 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="label">Role</label>
            <select {...register('role')} className="input">
              <option value="sales">Sales User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="label">Password</label>
            <div className="relative">
              <input
                {...register('password')}
                type={showPass ? 'text' : 'password'}
                className={cn('input pr-10', errors.password && 'border-crimson-400')}
                placeholder="Min 8 chars, upper + lower + number"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-crimson-600 mt-1">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="label">Confirm password</label>
            <input
              {...register('confirmPassword')}
              type={showPass ? 'text' : 'password'}
              className={cn('input', errors.confirmPassword && 'border-crimson-400')}
              placeholder="••••••••"
            />
            {errors.confirmPassword && (
              <p className="text-xs text-crimson-600 mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Create account <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-sm text-ink-500 dark:text-ink-400 mt-6">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-ink-900 dark:text-gold-400 font-medium hover:underline underline-offset-2"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
