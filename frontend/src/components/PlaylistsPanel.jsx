import { useState, useEffect } from 'react';
import { playlistApi } from '../api';
import { toast } from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import Button from './ui/Button';

const PlaylistsPanel = ({ videoId, onClose }) => {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedPlaylists, setSelectedPlaylists] = useState({});
  const [isCreating, setIsCreating] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const fetchPlaylists = async () => {
    try {
      setLoading(true);
      const data = await playlistApi.getUserPlaylists();
      setPlaylists(data || []);
    } catch (error) {
      toast.error('Failed to load playlists');
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePlaylist = async (playlistId) => {
    try {
      const isSelected = selectedPlaylists[playlistId];
      if (isSelected) {
        await playlistApi.removeFromPlaylist(playlistId, videoId);
      } else {
        await playlistApi.addToPlaylist(playlistId, videoId);
      }
      setSelectedPlaylists(prev => ({ ...prev, [playlistId]: !prev[playlistId] }));
      toast.success(isSelected ? 'Removed from playlist' : 'Added to playlist');
    } catch (error) {
      toast.error('Failed to update playlist');
    }
  };

  const onCreatePlaylist = async (data) => {
    try {
      const newPlaylist = await playlistApi.createPlaylist(data.name, data.description);
      setPlaylists(prev => [newPlaylist, ...prev]);
      reset();
      setIsCreating(false);
      toast.success('Playlist created');
    } catch (error) {
      toast.error('Failed to create playlist');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full max-h-96 overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-white">Save to Playlist</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <FiX size={24} />
          </button>
        </div>

        {!isCreating ? (
          <>
            <Button
              variant="primary"
              className="w-full mb-4"
              onClick={() => setIsCreating(true)}
            >
              <FiPlus size={18} className="mr-2" />
              Create Playlist
            </Button>

            <div className="space-y-2">
              {playlists.map(playlist => (
                <label key={playlist._id} className="flex items-center gap-3 p-2 bg-gray-700 rounded hover:bg-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedPlaylists[playlist._id] || false}
                    onChange={() => handleTogglePlaylist(playlist._id)}
                    className="w-4 h-4"
                  />
                  <span className="flex-1 text-gray-300">{playlist.name}</span>
                </label>
              ))}
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit(onCreatePlaylist)} className="space-y-4">
            <input
              {...register('name', { required: 'Name is required' })}
              placeholder="Playlist name"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white"
            />
            <textarea
              {...register('description')}
              placeholder="Description (optional)"
              rows="3"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white resize-none"
            />
            <div className="flex gap-2">
              <Button type="button" variant="secondary" onClick={() => setIsCreating(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" className="flex-1">
                Create
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PlaylistsPanel;
