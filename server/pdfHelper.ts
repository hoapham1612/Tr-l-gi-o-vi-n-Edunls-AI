/**
 * Lightweight PDF parsing helper using pdfjs-dist (eliminates redundant 56MB pdf-parse dependency)
 */
export async function parsePdfBuffer(fileBuffer: Buffer): Promise<{ numpages: number; text: string }> {
  try {
    const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
    const data = new Uint8Array(fileBuffer);
    const doc = await pdfjs.getDocument({ data }).promise;
    let fullText = '';
    const maxPagesToRead = Math.min(doc.numPages, 30);
    for (let i = 1; i <= maxPagesToRead; i++) {
      try {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        const strings = content.items.map((item: any) => item.str || '');
        fullText += strings.join(' ') + '\n';
      } catch {
        // continue
      }
    }
    return { numpages: doc.numPages, text: fullText.trim() };
  } catch (err: any) {
    console.warn('PDF parsing helper warning:', err?.message || err);
    return { numpages: 0, text: '' };
  }
}
