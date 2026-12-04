import {PROFILE} from '../data/profile';

async function ensureBufferPolyfill(): Promise<void> {
  if (typeof globalThis !== 'undefined' && !globalThis.Buffer) {
    const {Buffer} = await import('buffer');
    globalThis.Buffer = Buffer;
  }
}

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

let cachedBlobUrlPromise: Promise<string> | null = null;

/**
 * Generates the latest portfolio PDF strictly in the Lavender theme
 * (independent of the active web theme) and returns a reusable object URL.
 */
export function getOrCreatePortfolioPdfBlobUrl(): Promise<string> {
  if (cachedBlobUrlPromise) return cachedBlobUrlPromise;

  cachedBlobUrlPromise = (async () => {
    await ensureBufferPolyfill();
    const [{pdf}, {PortfolioPdfDocument, registerPortfolioPdfFonts}] =
      await Promise.all([
        import('@react-pdf/renderer'),
        import('./PortfolioPdfDocument'),
      ]);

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

    return URL.createObjectURL(blob);
  })().catch((err) => {
    cachedBlobUrlPromise = null;
    throw err;
  });

  return cachedBlobUrlPromise;
}

/**
 * Generates and downloads Shruti_Awasthi_Portfolio_2026.pdf in the Lavender theme
 * with embedded fonts, portrait asset, clickable hyperlinks, and unfolded origami butterfly.
 */
export async function exportCompletePortfolioPdf(): Promise<void> {
  const blobUrl = await getOrCreatePortfolioPdfBlobUrl();
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = 'Shruti_Awasthi_Portfolio_2026.pdf';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
