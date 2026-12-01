import { Link } from 'react-router-dom';

export default function Button({ to, href, children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-primary text-primary-inverse hover:bg-primary-hover',
    outline: 'border border-text-main/30 text-text-main hover:border-primary hover:text-primary',
    'outline-light': 'border border-text-inverse/50 text-text-inverse hover:bg-text-inverse hover:text-primary-inverse',
    text: 'px-0 text-text-main hover:text-primary',
  };
  const horizontalPadding = variant === 'text' ? 'px-0' : 'px-5';
  const classes = `inline-flex min-h-12 items-center justify-center gap-3 ${horizontalPadding} text-sm font-medium transition-colors ${variants[variant] ?? variants.primary} ${className}`;

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
