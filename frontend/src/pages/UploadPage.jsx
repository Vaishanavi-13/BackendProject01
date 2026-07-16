import { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../services/api';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const UploadPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('video', data.video[0]);
      formData.append('thumbnail', data.thumbnail[0]);
      await api.post('/videos/addVideo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Video uploaded');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl">
        <h1 className="text-3xl font-semibold">Upload a new video</h1>
        <p className="mt-2 text-sm text-slate-400">Files will be sent to your backend Cloudinary integration.</p>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="mb-2 block text-sm">Title</label>
            <input className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3" {...register('title', { required: 'Title is required' })} />
            {errors.title && <p className="mt-1 text-sm text-rose-400">{errors.title.message}</p>}
          </div>
          <div>
            <label className="mb-2 block text-sm">Description</label>
            <textarea className="min-h-32 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3" {...register('description', { required: 'Description is required' })} />
            {errors.description && <p className="mt-1 text-sm text-rose-400">{errors.description.message}</p>}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm">Video file</label>
              <input type="file" className="w-full rounded-2xl border border-dashed border-slate-700 bg-slate-950/70 px-4 py-3" {...register('video', { required: 'Video file is required' })} />
            </div>
            <div>
              <label className="mb-2 block text-sm">Thumbnail</label>
              <input type="file" className="w-full rounded-2xl border border-dashed border-slate-700 bg-slate-950/70 px-4 py-3" {...register('thumbnail', { required: 'Thumbnail is required' })} />
            </div>
          </div>
          <button className="w-full rounded-2xl bg-cyan-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-400" disabled={loading}>
            {loading ? 'Uploading...' : 'Upload video'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadPage;
