import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { videoApi } from '../api';
import { toast } from 'react-hot-toast';
import { FiSearch, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import VideoCard from '../components/VideoCard';
import Loader from '../components/ui/Loader';

const HomePage = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [sortBy, setSortBy] = useState('recent');

  const fetchVideos = async () => {
    setLoading(true);
    try {
      let data;
      if (searchQuery) {
        data = await videoApi.searchVideos(searchQuery, { page });
      } else {
        data = await videoApi.getAllVideos({ page, limit: 12, sortBy });
      }
      setVideos(data.videos || []);
      setTotalPages(Math.ceil((data.total || 0) / 12));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch videos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  useEffect(() => {
    fetchVideos();
  }, [page, searchQuery, sortBy]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-4">
          {searchQuery ? `Search Results: "${searchQuery}"` : 'Discover Videos'}
        </h1>

        {/* Sort/Filter Section */}
        <div className="flex flex-wrap gap-3 items-center">
          <label className="text-gray-400">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            <option value="recent">Most Recent</option>
            <option value="views">Most Viewed</option>
            <option value="trending">Trending</option>
          </select>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader />
        </div>
      ) : videos.length === 0 ? (
        <div className="text-center py-20">
          <FiSearch size={48} className="mx-auto text-gray-500 mb-4" />
          <p className="text-gray-400 text-lg">No videos found</p>
        </div>
      ) : (
        <>
          {/* Videos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
            {videos.map((video) => (
              <VideoCard key={video._id} video={video} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition"
              >
                <FiChevronLeft size={18} />
                Previous
              </button>

              <div className="flex gap-2">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = Math.max(1, page - 2) + i;
                  if (pageNum <= totalPages) {
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`px-3 py-2 rounded-lg transition ${
                          pageNum === page
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  }
                  return null;
                })}
              </div>

              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition"
              >
                Next
                <FiChevronRight size={18} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default HomePage;
