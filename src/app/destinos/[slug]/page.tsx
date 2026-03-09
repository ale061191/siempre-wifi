import { Metadata } from 'next';
import DestinationDetailPage from '@/components/DestinationDetailPage';

interface Props {
  params: { slug: string };
  searchParams: { startDate?: string; endDate?: string; days?: string; price?: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const destination = decodeURIComponent(params.slug);
  return {
    title: `eSIM para ${destination} — Siempre WiFi`,
    description: `Viaja a ${destination} con datos ilimitados. Activa tu eSIM en minutos y mantente conectado.`,
  };
}

export default function DestinationSlugPage({ params, searchParams }: Props) {
  const destination = decodeURIComponent(params.slug);

  const startDate = searchParams.startDate ? new Date(searchParams.startDate) : undefined;
  const endDate = searchParams.endDate ? new Date(searchParams.endDate) : undefined;
  const days = searchParams.days ? Number(searchParams.days) : undefined;
  const price = searchParams.price ? Number(searchParams.price) : undefined;

  return (
    <DestinationDetailPage
      destination={destination}
      startDate={startDate}
      endDate={endDate}
      days={days}
      price={price}
    />
  );
}
