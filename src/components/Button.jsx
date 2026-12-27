import SmartLink from './SmartLink';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border px-6 py-2 text-label-lg transition-colors duration-150';

const variants = {
  primary: 'border-primary bg-primary text-on-primary hover:border-primary-hover hover:bg-primary-hover',
  secondary: 'border-line bg-raised text-ink hover:border-ink hover:bg-low',
};

export default function Button({ to, variant = 'primary', className = '', ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  return to ? <SmartLink to={to} className={classes} {...props} /> : <button type="button" className={classes} {...props} />;
}
