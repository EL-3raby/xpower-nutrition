import { Metadata } from 'next';
import { getSiteUrl } from '@/lib/utils/seo';
import { getSiteConfig } from '@/lib/firebase/admin-actions';
import ProductsClientPage from './ProductsClientPage';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteConfig();
  const seoTitle =
    settings?.seoMetadata?.productsTitle?.trim() ||
    settings?.seoMetadata?.title?.trim() ||
    'PREMIUM SPORTS NUTRITION | PURE PERFORMANCE | PRIME QUALITY';
  const seoDescription =
    settings?.seoMetadata?.productsDescription?.trim() ||
    settings?.seoMetadata?.description?.trim() ||
    'تصفح المجموعة الكاملة من المكملات الرياضية الأصلية 100% في مصر: كرياتين، بروتين، واي بروتين، وضخامة عضلية بأعلى جودة ونقاء.';
  const seoImage = settings?.seoMetadata?.ogImageUrl?.trim() || '/images/logo-custom.png';

  return {
    title: {
      absolute: seoTitle,
    },
    description: seoDescription,
    alternates: {
      canonical: getSiteUrl('/products'),
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: getSiteUrl('/products'),
      siteName: 'Xpower Nutrition',
      images: [seoImage],
      locale: 'ar_EG',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [seoImage],
    },
  };
}

export default function ProductsPage() {
  return <ProductsClientPage />;
}
