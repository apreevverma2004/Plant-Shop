export default function Button({ href, variant = 'primary', className = '', children, onClick }) {
  const classes = {
    primary: 'btn-primary',
    outline: 'btn-outline',
    accent: 'btn-accent',
  }[variant] || 'btn-primary';

  const combined = `${classes} ${className} inline-flex items-center gap-2`;

  if (href) {
    return <a href={href} className={combined}>{children}</a>;
  }
  return <button onClick={onClick} className={combined}>{children}</button>;
}
