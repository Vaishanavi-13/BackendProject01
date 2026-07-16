import clsx from 'clsx';

const Avatar = ({ src, alt = 'Avatar', size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  return (
    <img
      src={src}
      alt={alt}
      className={clsx(
        'rounded-full object-cover',
        sizes[size],
        className
      )}
      onError={(e) => {
        e.target.src = 'https://via.placeholder.com/200';
      }}
    />
  );
};

export default Avatar;
