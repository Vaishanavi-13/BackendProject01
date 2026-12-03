import { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '@/api/axiosInstance';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import { FiUploadCloud, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const VideoUpload = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [videoPreview, setVideoPreview] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnailPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', data.title.trim());
      formData.append('description', data.description.trim());
      if (data.videoFile?.[0]) formData.append('video', data.videoFile[0]);
      if (data.thumbnailFile?.[0]) formData.append('thumbnail', data.thumbnailFile[0]);

      await api.post('/videos/addVideo', formData, {
        timeout: 300000,
      });
      
      toast.success('Video uploaded successfully!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload video');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-yt-dark-surface p-6 rounded-2xl shadow-lg border border-gray-800">
      <h1 className="text-2xl font-bold text-white mb-6">Upload Video</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-300">Video File</label>
            <div className="relative w-full aspect-video bg-gray-800 rounded-xl border-2 border-dashed border-gray-600 flex flex-col items-center justify-center overflow-hidden hover:border-blue-500 transition-colors">
              {videoPreview ? (
                <>
                  <video src={videoPreview} className="w-full h-full object-cover" />
                  <button 
                    type="button" 
                    onClick={() => setVideoPreview(null)}
                    className="absolute top-2 right-2 p-1 bg-black/70 rounded-full hover:bg-black text-white"
                  >
                    <FiX size={16} />
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center text-gray-400">
                  <FiUploadCloud size={32} className="mb-2" />
                  <span className="text-sm">Click to upload video (MP4)</span>
                </div>
              )}
              <input 
                type="file" 
                accept="video/*" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                {...register('videoFile', { 
                  required: 'Video file is required',
                  onChange: handleVideoChange
                })}
              />
            </div>
            {errors.videoFile && <span className="text-xs text-red-500">{errors.videoFile.message}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-300">Thumbnail</label>
            <div className="relative w-full aspect-video bg-gray-800 rounded-xl border-2 border-dashed border-gray-600 flex flex-col items-center justify-center overflow-hidden hover:border-blue-500 transition-colors">
              {thumbnailPreview ? (
                <>
                  <img src={thumbnailPreview} alt="Thumbnail preview" className="w-full h-full object-cover" />
                  <button 
                    type="button" 
                    onClick={() => setThumbnailPreview(null)}
                    className="absolute top-2 right-2 p-1 bg-black/70 rounded-full hover:bg-black text-white"
                  >
                    <FiX size={16} />
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center text-gray-400">
                  <FiUploadCloud size={32} className="mb-2" />
                  <span className="text-sm">Click to upload thumbnail (JPG/PNG)</span>
                </div>
              )}
              <input 
                type="file" 
                accept="image/*" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                {...register('thumbnailFile', { 
                  required: 'Thumbnail is required',
                  onChange: handleThumbnailChange
                })}
              />
            </div>
            {errors.thumbnailFile && <span className="text-xs text-red-500">{errors.thumbnailFile.message}</span>}
          </div>
        </div>

        <Input
          label="Title"
          type="text"
          placeholder="Give your video a catchy title"
          {...register('title', { required: 'Title is required' })}
          error={errors.title?.message}
        />

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-300 ml-1">Description</label>
          <textarea
            rows={5}
            className="w-full px-4 py-3 bg-transparent border border-gray-700 rounded-lg outline-none focus:border-blue-500 text-yt-text-primary resize-none transition-colors"
            placeholder="Tell viewers about your video..."
            {...register('description', { required: 'Description is required' })}
          />
          {errors.description && <span className="text-xs text-red-500 ml-1">{errors.description.message}</span>}
        </div>

        <div className="flex justify-end pt-4 border-t border-gray-800 gap-4">
          <Button type="button" variant="ghost" onClick={() => navigate('/')}>Cancel</Button>
          <Button type="submit" variant="primary" isLoading={isLoading}>Upload Video</Button>
        </div>
      </form>
    </div>
  );
};

export default VideoUpload;
