import TermsPage from '@/components/TermsPage';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Términos y Condiciones — Siempre WiFi',
  description: 'Lee nuestros términos y condiciones de uso del servicio de eSIM.',
};

export default function TerminosPage() {
  return (
    <>
      <Navbar />
      <TermsPage />
      <Footer />
    </>
  );
}
