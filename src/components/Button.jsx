import { Link } from 'react-router-dom';

export default function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const classes = `button button-${variant}${className ? ` ${className}` : ''}`;

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
