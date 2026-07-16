import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const password = watch('password');
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);

  const onAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const onCoverChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('username', data.username);
      formData.append('email', data.email);
      formData.append('fullname', data.fullname);
      formData.append('password', data.password);
      if (data.avatar?.[0]) {
        formData.append('avatar', data.avatar[0]);
      }
      if (data.coverImage?.[0]) {
        formData.append('coverImage', data.coverImage[0]);
      }

      const success = await registerUser(formData);
      if (success) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="bg-gray-800 rounded-xl shadow-2xl p-8 border border-gray-700">
          <h1 className="text-3xl font-bold text-white mb-2">Create Your Account</h1>
          <p className="text-gray-400 mb-8">Join the community to upload, share, and engage with content</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                {...register('fullname', {
                  required: 'Full name is required',
                  minLength: { value: 2, message: 'Must be at least 2 characters' }
                })}
                error={errors.fullname?.message}
              />

              <Input
                label="Username"
                placeholder="Choose a username"
                {...register('username', {
                  required: 'Username is required',
                  minLength: { value: 3, message: 'Must be at least 3 characters' },
                  pattern: { value: /^[a-zA-Z0-9_-]+$/, message: 'Only letters, numbers, _ and - allowed' }
                })}
                error={errors.username?.message}
              />
            </div>

            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' }
              })}
              error={errors.email?.message}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a strong password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Must be at least 6 characters' }
                })}
                error={errors.password?.message}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-11 text-gray-400 hover:text-gray-300"
              >
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Avatar (Required)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    {...register('avatar', { required: 'Avatar is required' })}
                    onChange={onAvatarChange}
                    className="hidden"
                    id="avatar-input"
                  />
                  <label
                    htmlFor="avatar-input"
                    className="block w-full px-4 py-3 bg-gray-700 border-2 border-dashed border-gray-600 rounded-lg cursor-pointer hover:border-blue-500 transition text-gray-400 text-center"
                  >
                    {avatarPreview ? 'Change avatar' : 'Choose avatar'}
                  </label>
                  {avatarPreview && (
                    <img src={avatarPreview} alt="Avatar preview" className="mt-2 h-20 w-20 rounded-lg object-cover" />
                  )}
                </div>
                {errors.avatar && <p className="text-red-500 text-sm mt-1">{errors.avatar.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Cover Image (Optional)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    {...register('coverImage')}
                    onChange={onCoverChange}
                    className="hidden"
                    id="cover-input"
                  />
                  <label
                    htmlFor="cover-input"
                    className="block w-full px-4 py-3 bg-gray-700 border-2 border-dashed border-gray-600 rounded-lg cursor-pointer hover:border-blue-500 transition text-gray-400 text-center"
                  >
                    {coverPreview ? 'Change cover' : 'Choose cover'}
                  </label>
                  {coverPreview && (
                    <img src={coverPreview} alt="Cover preview" className="mt-2 h-20 w-full rounded-lg object-cover" />
                  )}
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              loading={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-8">
            <p className="text-gray-400 text-center">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-500 hover:text-blue-400 font-semibold">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
