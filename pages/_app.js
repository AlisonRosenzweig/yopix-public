import '../styles/globals.css';
import '../styles/cursors/cursors.css';
import '../styles/cursors/eyedropper.css';
import '../styles/cursors/mac-cursors.css';
import Head from 'next/head';
import { useEffect } from 'react';

function MyApp({ Component, pageProps }) {
  // Add client-side error handling
  useEffect(() => {
    const handleError = (error) => {
      console.error('Global error caught:', error);
    };

    window.addEventListener('error', handleError);
    
    return () => {
      window.removeEventListener('error', handleError);
    };
  }, []);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="YoPix" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <title>YoPix - 16×16 Pixel Art Converter</title>
      </Head>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp; 