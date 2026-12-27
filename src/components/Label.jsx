export default function Label({ as = 'span', strong = false, className = 'text-muted', children }) {
  const Tag = as;
  return (
    <Tag className={`font-mono uppercase ${strong ? 'text-label-md' : 'text-label-sm'} ${className}`}>{children}</Tag>
  );
}
