import { FiActivity } from 'react-icons/fi';
import Button from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const PlaceholderPage = ({ title, description }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
    >
      <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-black/50">
        <FiActivity size={48} className="text-gray-400" />
      </div>
      <h1 className="text-3xl font-bold text-white mb-4">{title}</h1>
      <p className="text-gray-400 max-w-md mb-8">
        {description || "This feature is currently under construction and will be available in the next update."}
      </p>
      <Button variant="primary" onClick={() => navigate('/')} className="rounded-full px-8">
        Return Home
      </Button>
    </motion.div>
  );
};

export default PlaceholderPage;
