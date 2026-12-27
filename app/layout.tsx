import { Noto_Sans_KR } from 'next/font/google';
import './globals.scss';

const notoSansKR = Noto_Sans_KR({
  variable: '--font-noto-sans-kr',
  subsets: ['cyrillic', 'latin'],
  display: 'swap',
});

export default function RootLayout({ children }: LayoutProps<'/'>): React.ReactNode {
  return (
    <html lang="en" className={notoSansKR.variable}>
      <body>{children}</body>
    </html>
  );
}
