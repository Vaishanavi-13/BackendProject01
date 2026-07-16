import { clsx } from 'clsx';

const Avatar = ({ src, alt, size = 'md', className, onClick }) => {
  const sizes = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-24 h-24',
  };

  return (
    <div 
      className={clsx(
        'relative rounded-full overflow-hidden flex-shrink-0 bg-gray-800', 
        sizes[size], 
        className,
        onClick && 'cursor-pointer'
      )}
      onClick={onClick}
    >
      {src ? (
        <img 
          src={src} 
          alt={alt || 'Avatar'} 
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = `https://ui-avatars.com/api/?name=${alt || 'U'}&background=random`;
          }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-800 text-sm">
          {alt ? alt.charAt(0).toUpperCase() : 'U'}
        </div>
      )}
    </div>
  );
};

export default Avatar;
