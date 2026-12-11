import { Layout } from './components/Layout';
import { AppProvider, useApp } from './context/AppContext';
import { MediaProvider } from './context/MediaContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { SchoolLifePage } from './pages/SchoolLifePage';
import { StagesPage } from './pages/StagesPage';

function PageRenderer() {
  const { currentPage } = useApp();

  switch (currentPage) {
    case 'about':
      return <AboutPage />;
    case 'stages':
      return <StagesPage />;
    case 'school-life':
      return <SchoolLifePage />;
    case 'news':
      return <NewsPage />;
    case 'gallery':
      return <GalleryPage />;
    case 'registration':
      return <RegistrationPage />;
    case 'contact':
      return <ContactPage />;
    case 'home':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <MediaProvider>
        <Layout>
          <PageRenderer />
        </Layout>
      </MediaProvider>
    </AppProvider>
  );
}
