import * as pdfjsLib from 'pdfjs-dist';

// Configure PDF.js worker
if (typeof window !== 'undefined') {
  try {
    // Prefer local same-origin worker from /public/pdf.worker.min.mjs to eliminate CORS / cross-origin worker blocking
    pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
  } catch (e) {
    console.warn('Could not set pdfjs workerSrc:', e);
  }
}

export interface ExtractedPageInfo {
  pageIndex: number; // 1-based
  printedPageNumber: number;
  text: string;
  isScannedImageOnly: boolean;
  charCount: number;
}

export interface PdfInspectionResult {
  numPages: number;
  pages: ExtractedPageInfo[];
  pdfDoc: any;
  hasTextLayer: boolean;
}

// Track active render tasks per canvas element to cancel overlapping renders gracefully
const activeCanvasRenderTasks = new WeakMap<HTMLCanvasElement, any>();

/**
 * Load PDF from ArrayBuffer using pdfjs-dist
 */
export async function loadPdfDocument(arrayBuffer: ArrayBuffer): Promise<any> {
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
    cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/cmaps/',
    cMapPacked: true,
  });
  return await loadingTask.promise;
}

/**
 * Load PDF directly from a URL (e.g. streaming endpoint or static assets)
 */
export async function loadPdfFromUrl(url: string): Promise<any> {
  const loadingTask = pdfjsLib.getDocument({
    url,
    cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/cmaps/',
    cMapPacked: true,
  });
  return await loadingTask.promise;
}

/**
 * Smart loader: loads from URL with fallback to fetch ArrayBuffer
 */
export async function loadPdfSmart(urlOrBuffer: string | ArrayBuffer): Promise<any> {
  if (typeof urlOrBuffer !== 'string') {
    return loadPdfDocument(urlOrBuffer);
  }

  try {
    return await loadPdfFromUrl(urlOrBuffer);
  } catch (err: any) {
    console.warn('[pdfService] loadPdfFromUrl failed, falling back to ArrayBuffer fetch:', err?.message || err);
    const res = await fetch(urlOrBuffer);
    if (!res.ok) {
      throw new Error(`Không thể tải tệp PDF (${res.status} ${res.statusText})`);
    }
    const buf = await res.arrayBuffer();
    return await loadPdfDocument(buf);
  }
}

/**
 * Extract text and metadata from a specific page
 */
export async function extractPageText(pdfDoc: any, pageIndex: number): Promise<ExtractedPageInfo> {
  const page = await pdfDoc.getPage(pageIndex);
  const textContent = await page.getTextContent();
  
  const text = textContent.items
    .map((item: any) => (item && typeof item.str === 'string' ? item.str : ''))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

  // If text is extremely short, it's typically a scanned book page requiring OCR
  const isScannedImageOnly = text.length < 25;

  return {
    pageIndex,
    printedPageNumber: pageIndex,
    text,
    isScannedImageOnly,
    charCount: text.length,
  };
}

/**
 * Extract all pages from a loaded PDF with a progress callback
 */
export async function inspectAndExtractPdf(
  pdfDoc: any,
  onProgress?: (current: number, total: number) => void
): Promise<PdfInspectionResult> {
  const numPages = pdfDoc.numPages;
  const pages: ExtractedPageInfo[] = [];
  let totalChars = 0;

  for (let i = 1; i <= numPages; i++) {
    const pageInfo = await extractPageText(pdfDoc, i);
    pages.push(pageInfo);
    totalChars += pageInfo.charCount;
    if (onProgress) {
      onProgress(i, numPages);
    }
  }

  const hasTextLayer = totalChars > numPages * 15;

  return {
    numPages,
    pages,
    pdfDoc,
    hasTextLayer,
  };
}

/**
 * Get natural dimensions of a PDF page at scale 1.0
 */
export async function getPageNaturalDimensions(
  pdfDoc: any,
  pageIndex: number = 1
): Promise<{ width: number; height: number; aspectRatio: number }> {
  const page = await pdfDoc.getPage(pageIndex);
  const viewport = page.getViewport({ scale: 1.0 });
  return {
    width: viewport.width,
    height: viewport.height,
    aspectRatio: viewport.width / viewport.height,
  };
}

/**
 * Render a specific page onto an HTML5 Canvas element with concurrency protection,
 * Hi-DPI retina display support, and paper background fill.
 */
export async function renderPageToCanvas(
  pdfDoc: any,
  pageIndex: number,
  canvas: HTMLCanvasElement,
  scale: number = 1.4
): Promise<void> {
  if (!pdfDoc || !canvas) return;

  // 1. Cancel previous render task if one is already active on this canvas
  const prevTask = activeCanvasRenderTasks.get(canvas);
  if (prevTask) {
    try {
      prevTask.cancel();
    } catch {
      // Ignored
    }
    activeCanvasRenderTasks.delete(canvas);
  }

  const page = await pdfDoc.getPage(pageIndex);
  const viewport = page.getViewport({ scale });
  
  // Set dimensions with devicePixelRatio support for crisp text & illustration display
  const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
  canvas.width = Math.floor(viewport.width * dpr);
  canvas.height = Math.floor(viewport.height * dpr);
  canvas.style.width = `${Math.floor(viewport.width)}px`;
  canvas.style.height = `${Math.floor(viewport.height)}px`;

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  // Fill canvas with white paper background immediately
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, viewport.width, viewport.height);

  const renderContext = {
    canvasContext: ctx,
    viewport,
  };

  const renderTask = page.render(renderContext);
  activeCanvasRenderTasks.set(canvas, renderTask);

  try {
    await renderTask.promise;
  } catch (err: any) {
    if (err?.name === 'RenderingCancelledException') {
      // Expected when user quickly changes pages or scale
      return;
    }
    throw err;
  } finally {
    if (activeCanvasRenderTasks.get(canvas) === renderTask) {
      activeCanvasRenderTasks.delete(canvas);
    }
    ctx.restore();
  }
}
