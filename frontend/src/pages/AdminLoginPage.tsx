import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { toast } from 'sonner';
import { ShieldCheck, Loader2, Lock } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [loading, setLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', data);
      const { user, access_token } = response.data;
      
      if (user.role !== 'ADMIN') {
        toast.error('Access Denied: Only administrators can login here');
        return;
      }

      setAuth(user, access_token);
      toast.success('Admin authenticated successfully');
      navigate('/admin/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="max-w-md w-full bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500/10 rounded-2xl mb-4">
            <ShieldCheck className="w-10 h-10 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-white">Admin Control Panel</h2>
          <p className="text-slate-400 mt-2">Authorized Access Only</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Admin Email
            </label>
            <div className="relative">
              <input
                {...register('email')}
                type="email"
                className="w-full px-4 py-3 rounded-lg border border-slate-700 bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none transition-all pl-10"
                placeholder="admin@storerate.com"
              />
              <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            </div>
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Secret Password
            </label>
            <div className="relative">
              <input
                {...register('password')}
                type="password"
                className="w-full px-4 py-3 rounded-lg border border-slate-700 bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none transition-all pl-10"
                placeholder="••••••••"
              />
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            </div>
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-red-900/20"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Authenticate Admin
          </button>
        </form>
        
        <div className="mt-8 pt-6 border-t border-slate-700 text-center">
          <button 
            onClick={() => navigate('/user/login')}
            className="text-slate-400 hover:text-white text-sm transition-colors"
          >
            Switch to User Portal
          </button>
        </div>
      </div>
    </div>
  );
};
