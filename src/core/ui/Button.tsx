type Props = React.ComponentProps<'a'> & { variant?: 'primary' | 'light' | 'outline' };

const variants = {
  primary: 'bg-brand text-white border-transparent',
  light: 'bg-night-text text-night border-transparent',
  outline: 'border-night-line text-night-text',
};

export function Button({ variant = 'primary', className = '', ...props }: Props) {
  return (
    <a className={`inline-flex min-h-10 items-center justify-center rounded-md border px-[18px] text-sm font-semibold ${variants[variant]} ${className}`} {...props} />
  );
}