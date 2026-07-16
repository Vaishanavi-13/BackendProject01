import { useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import { toast } from 'react-hot-toast';

const TweetsPage = () => {
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState('');

  const loadTweets = async () => {
    try {
      setLoading(true);
      const response = await api.get('/tweets/getTweets');
      setTweets(response.data?.tweets || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to load tweets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTweets();
  }, []);

  const submitTweet = async (event) => {
    event.preventDefault();
    try {
      await api.post('/tweets/createTweet', { content });
      setContent('');
      loadTweets();
      toast.success('Tweet posted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to post tweet');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <h1 className="text-3xl font-semibold">Tweets</h1>
          <form onSubmit={submitTweet} className="mt-4 space-y-3">
            <textarea value={content} onChange={(e) => setContent(e.target.value)} className="min-h-24 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3" placeholder="What is happening?" />
            <button className="rounded-full bg-cyan-500 px-4 py-2 font-medium text-slate-950">Post tweet</button>
          </form>
        </div>
        {tweets.map((tweet) => (
          <div key={tweet._id} className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <p className="font-medium">{tweet.owner?.fullname || 'User'}</p>
            <p className="mt-2 text-slate-400">{tweet.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TweetsPage;
