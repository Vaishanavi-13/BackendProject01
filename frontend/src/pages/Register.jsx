import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '@/context/AuthContext';
import { useNavigate, Link, Navigate, useLocation } from 'react-router-dom';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import { FiVideo, FiUploadCloud } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { register: registerUser, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const redirectTo = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search || ''}`
    : '/';

  // If already logged in, redirect to the originally requested page or home
  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleFileChange = (e, setPreview) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('username', data.username.trim());
      formData.append('email', data.email.trim());
      formData.append('fullname', data.fullname.trim());
      formData.append('password', data.password);
      if (data.avatar?.[0]) formData.append('avatar', data.avatar[0]);
      if (data.coverImage?.[0]) formData.append('coverImage', data.coverImage[0]);

      await registerUser(formData);
      navigate('/login', { state: { from: location.state?.from } });
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yt-dark-bg px-4 py-12 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[100px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg bg-yt-dark-surface/80 backdrop-blur-md p-8 rounded-2xl border border-gray-800 shadow-xl z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-youtube-red rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-red-500/20">
            <FiVideo size={28} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Create an Account</h2>
          <p className="text-gray-400 mt-2">Join Streamly today</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              {...register('fullname', { required: 'Full name is required' })}
              error={errors.fullname?.message}
            />
            <Input
              label="Username"
              type="text"
              placeholder="johndoe123"
              {...register('username', { required: 'Username is required' })}
              error={errors.username?.message}
            />
          </div>

          <Input
            label="Email"
            type="email"
            placeholder="john@example.com"
            {...register('email', { required: 'Email is required' })}
            error={errors.email?.message}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Password must be at least 6 characters'} })}
            error={errors.password?.message}
          />
          
          <div className="pt-2">
            <label className="block text-sm font-medium text-yt-text-primary ml-1 mb-2">Avatar (Required)</label>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-800 overflow-hidden border border-gray-700 shrink-0">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FiUploadCloud size={24} className="text-gray-500" />
                  </div>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-800 file:text-white hover:file:bg-gray-700"
                {...register('avatar', { 
                  required: 'Avatar is required',
                  onChange: (e) => handleFileChange(e, setAvatarPreview)
                })}
              />
            </div>
            {errors.avatar && <span className="text-xs text-red-500 ml-1">{errors.avatar.message}</span>}
          </div>

          <div className="pt-2">
            <label className="block text-sm font-medium text-yt-text-primary ml-1 mb-2">Cover Image (Optional)</label>
            <div className="w-full h-24 rounded-lg bg-gray-800 overflow-hidden border border-gray-700 relative mb-2">
              {coverPreview ? (
                <img src={coverPreview} alt="Cover preview" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <FiUploadCloud size={32} className="text-gray-500" />
                </div>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-800 file:text-white hover:file:bg-gray-700"
              {...register('coverImage', {
                onChange: (e) => handleFileChange(e, setCoverPreview)
              })}
            />
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            className="w-full mt-8"
            isLoading={isLoading}
          >
            Sign up
          </Button>
        </form>

        <p className="text-center text-gray-400 mt-6 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-500 hover:text-blue-400 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
