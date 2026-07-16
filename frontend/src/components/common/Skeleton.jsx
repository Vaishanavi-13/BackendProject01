import { clsx } from 'clsx';

const Skeleton = ({ className, type = 'text' }) => {
  const baseStyle = 'animate-pulse bg-gray-700/50';

  if (type === 'avatar') {
    return <div className={clsx(baseStyle, 'rounded-full w-10 h-10', className)} />;
  }

  if (type === 'thumbnail') {
    return <div className={clsx(baseStyle, 'rounded-xl w-full aspect-video', className)} />;
  }

  return <div className={clsx(baseStyle, 'rounded-md h-4 w-full', className)} />;
};

export default Skeleton;
