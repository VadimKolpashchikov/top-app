import type HTagProps from './HTag.props';
import styles from './HTag.module.scss';

export default function HTag({
  level = 1,
  children,
  ...props
}: HTagProps): React.ReactNode {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

  return (
    <Tag {...props} className={styles.htag}>{children}</Tag>
  );
}
