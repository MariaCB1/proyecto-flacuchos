import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://www.flacuchosbaena.com';
const DEFAULT_IMAGE = `${SITE_URL}/img/portada.png`;
const DEFAULT_TITLE = 'Flacuchos - Protectora de Animales | Adopción y Rescate en Baena';
const DEFAULT_DESC = 'Protectora de animales sin ánimo de lucro en Baena (Córdoba). Más de 150 animales rescatados desde 2019. Adopta perros y gatos, hazte socio, voluntario o colabora con donaciones.';

function SEO({ title, description, path, image, noindex }) {
  const pageTitle = title ? `${title} | Flacuchos` : DEFAULT_TITLE;
  const pageDesc = description || DEFAULT_DESC;
  const pageUrl = path ? `${SITE_URL}${path}` : SITE_URL;
  const pageImage = image || DEFAULT_IMAGE;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}
      <link rel="canonical" href={pageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:image:alt" content={pageTitle} />
      <meta property="og:locale" content="es_ES" />
      <meta property="og:site_name" content="Flacuchos" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={pageUrl} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDesc} />
      <meta name="twitter:image" content={pageImage} />
      <meta name="twitter:image:alt" content={pageTitle} />
    </Helmet>
  );
}

export default SEO;
