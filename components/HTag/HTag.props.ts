import type { ComponentProps } from 'react';

export default interface HTagProps extends ComponentProps<'h1'> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}
