import {pdf} from '@react-pdf/renderer';
import {PROFILE} from '../data/profile';
import {
  PortfolioPdfDocument,
  registerPortfolioPdfFonts,
} from './PortfolioPdfDocument';

async function loadImageAsDataUrl(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Failed to read image data'));
        }
      };
      reader.onerror = () => reject(new Error('Image read error'));
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

async function ensureFontsPreloaded(origin: string): Promise<void> {
  const fontPaths = [
    '/fonts/CormorantGaramond-400-normal.ttf',
    '/fonts/CormorantGaramond-600-normal.ttf',
    '/fonts/CormorantGaramond-400-italic.ttf',
    '/fonts/DMSans-400-normal.ttf',
    '/fonts/DMSans-500-normal.ttf',
    '/fonts/DMSans-700-normal.ttf',
    '/fonts/DMSans-400-italic.ttf',
  ];

  await Promise.all(
    fontPaths.map((p) => fetch(`${origin}${p}`).catch(() => null)),
  );
}

/**
 * Generates and downloads Shruti_Awasthi_Portfolio.pdf with embedded fonts,
 * portrait asset, clickable hyperlinks, and the static fully-unfolded origami butterfly.
 */
export async function exportCompletePortfolioPdf(): Promise<void> {
  const origin = window.location.origin;
  registerPortfolioPdfFonts(origin);

  const primaryPortraitPath =
    PROFILE.portraitUrl || PROFILE.portraitPhotos[0]?.src || null;

  const [portraitDataUrl] = await Promise.all([
    primaryPortraitPath ? loadImageAsDataUrl(primaryPortraitPath) : null,
    ensureFontsPreloaded(origin),
  ]);

  const blob = await pdf(
    <PortfolioPdfDocument portraitDataUrl={portraitDataUrl} />,
  ).toBlob();

  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = 'Shruti_Awasthi_Portfolio_2026.pdf';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 4000);
}
