import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { commentApi, likeApi } from '../api';
import { toast } from 'react-hot-toast';
import { FiThumbsUp, FiTrash2, FiEdit2 } from 'react-icons/fi';
import Avatar from './ui/Avatar';
import Button from './ui/Button';
import { formatDistanceToNow } from 'date-fns';

const CommentSection = ({ videoId, owner }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const { register, handleSubmit, reset, setValue, watch } = useForm();
  const content = watch('content');

  const fetchComments = async () => {
    try {
      setLoading(true);
      const data = await commentApi.getVideoComments(videoId);
      setComments(data || []);
    } catch (error) {
      toast.error('Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [videoId]);

  const onSubmit = async (data) => {
    try {
      if (editingId) {
        await commentApi.updateComment(editingId, data.content);
        setComments(prev => prev.map(c => c._id === editingId ? { ...c, content: data.content } : c));
        setEditingId(null);
        toast.success('Comment updated');
      } else {
        const newComment = await commentApi.addComment(videoId, data.content);
        setComments(prev => [newComment, ...prev]);
        toast.success('Comment added');
      }
      reset();
    } catch (error) {
      toast.error('Failed to post comment');
    }
  };

  const handleDelete = async (commentId) => {
    if (confirm('Delete this comment?')) {
      try {
        await commentApi.deleteComment(commentId);
        setComments(prev => prev.filter(c => c._id !== commentId));
        toast.success('Comment deleted');
      } catch (error) {
        toast.error('Failed to delete comment');
      }
    }
  };

  const handleEdit = (comment) => {
    setEditingId(comment._id);
    setValue('content', comment.content);
  };

  const handleLike = async (commentId) => {
    try {
      await likeApi.toggleLikeComment(commentId);
      setComments(prev => prev.map(c => 
        c._id === commentId 
          ? { ...c, isLiked: !c.isLiked, likeCount: c.isLiked ? c.likeCount - 1 : c.likeCount + 1 }
          : c
      ));
    } catch (error) {
      toast.error('Failed to like comment');
    }
  };

  return (
    <div className="mt-8 space-y-6">
      <h3 className="text-xl font-semibold text-white">Comments ({comments.length})</h3>

      {/* Add Comment Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <textarea
          {...register('content', { required: 'Comment cannot be empty', maxLength: 500 })}
          placeholder="Add a comment..."
          rows="3"
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none"
        />
        <div className="flex gap-3 justify-end">
          {editingId && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setEditingId(null);
                reset();
              }}
            >
              Cancel
            </Button>
          )}
          <Button
            type="submit"
            variant="primary"
            disabled={!content || loading}
          >
            {editingId ? 'Update Comment' : 'Post Comment'}
          </Button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-4">
        {loading ? (
          <p className="text-gray-400">Loading comments...</p>
        ) : comments.length === 0 ? (
          <p className="text-gray-400">No comments yet. Be the first to comment!</p>
        ) : (
          comments.map(comment => (
            <div key={comment._id} className="flex gap-3 pb-4 border-b border-gray-700">
              <Avatar src={comment.owner?.avatar} alt={comment.owner?.fullname} size="sm" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-white text-sm">{comment.owner?.fullname}</p>
                  <p className="text-xs text-gray-500">@{comment.owner?.username}</p>
                  <p className="text-xs text-gray-500">•</p>
                  <p className="text-xs text-gray-500">
                    {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                  </p>
                </div>
                <p className="text-gray-300 text-sm mt-1">{comment.content}</p>
                <div className="flex items-center gap-4 mt-2">
                  <button
                    onClick={() => handleLike(comment._id)}
                    className={`flex items-center gap-1 text-xs transition ${
                      comment.isLiked ? 'text-blue-400' : 'text-gray-500 hover:text-gray-400'
                    }`}
                  >
                    <FiThumbsUp size={14} />
                    <span>{comment.likeCount || 0}</span>
                  </button>
                  {owner?._id === comment.owner?._id && (
                    <>
                      <button
                        onClick={() => handleEdit(comment)}
                        className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-400 transition"
                      >
                        <FiEdit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(comment._id)}
                        className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-400 transition"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;
