import { Typography } from '../theme/theme';

interface GreetingProps {
  name: string;
  className?: string;
}

export function Greeting({ name, className = '' }: GreetingProps) {
  return (
    <p className={`${Typography.bodyLarge} m-0 ${className}`.trim()}>
      Hello {name}!
    </p>
  );
}
