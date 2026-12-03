import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '@/context/AuthContext';
import { useNavigate, Link, Navigate, useLocation } from 'react-router-dom';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import { FiVideo, FiEye, FiEyeOff } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const redirectTo = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search || ''}`
    : '/';

  // If already logged in, redirect to the originally requested page or home
  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const identifier = data.email.trim();
      await login({
        identifier,
        email: identifier,
        password: data.password,
      });
      navigate(redirectTo, { replace: true });
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yt-dark-bg px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[100px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-yt-dark-surface/80 backdrop-blur-md p-8 rounded-2xl border border-gray-800 shadow-xl z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-youtube-red rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-red-500/20">
            <FiVideo size={28} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Sign in to Streamly</h2>
          <p className="text-gray-400 mt-2">Welcome back! Please enter your details.</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Email or Username"
            type="text"
            placeholder="Enter your email or username"
            {...register('email', { required: 'Email or Username is required' })}
            error={errors.email?.message}
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className="pr-10"
              {...register('password', { required: 'Password is required' })}
              error={errors.password?.message}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-9 text-gray-400 hover:text-gray-200"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>
          
          <Button 
            type="submit" 
            variant="primary" 
            className="w-full mt-6"
            isLoading={isLoading}
          >
            Sign in
          </Button>
        </form>

        <p className="text-center text-gray-400 mt-6 text-sm">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-500 hover:text-blue-400 font-medium transition-colors">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
