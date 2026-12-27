import type { Metadata } from 'next';
import styles from './page.module.scss';
import { HTag } from '@/components';

export const metadata: Metadata = {
  title: 'Top App',
  description: 'Приложение топа рейтингов',
};

export default function Home(): React.ReactNode {
  return (
    <div className={styles.page}>
      <HTag>123</HTag>
      <HTag level={2}>123</HTag>
      <HTag level={3}>123</HTag>
      <HTag level={4}>123</HTag>
      <HTag level={5}>123</HTag>
      <HTag level={6}>123</HTag>
    </div>
  );
}
