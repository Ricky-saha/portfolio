import { Link, useLocation } from 'react-router';

const isPlainClick = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

// One link for every destination: home sections ("/#work"), routes ("/resume"),
// and external or mailto URLs.
export default function SmartLink({ to, onClick, children, ...props }) {
  const { pathname } = useLocation();

  // Files, such as the résumé PDF, are fetched by the browser and not the router.
  const isRoute = to.startsWith('/') && !props.download && !props.target;

  if (!isRoute) {
    const external = to.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {};
    return (
      <a href={to} onClick={onClick} {...external} {...props}>
        {children}
      </a>
    );
  }

  const handleClick = (e) => {
    onClick?.(e);
    const [path, hash] = to.split('#');
    if (path !== '/' || pathname !== '/' || !isPlainClick(e)) return;

    // Already on the home page, so scroll there smoothly instead of navigating.
    const target = document.getElementById(hash || 'top');
    if (!target) return;
    e.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    target.focus({ preventScroll: true });
    window.history.replaceState(window.history.state, '', to);
  };

  return (
    <Link to={to} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
