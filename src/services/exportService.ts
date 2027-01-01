import { normalizeVietnameseText } from '../utils/vietnameseTypography';

/**
 * EDUNLS AI - Export Service
 * Provides utilities for exporting lesson plans, exam matrices, and reviews
 * to Microsoft Word (.doc format), Text (.txt), and Print styles.
 */

export const exportService = {
  /**
   * Export content to Microsoft Word format with strict pedagogical styling:
   * - Paper: A4 Portrait (210mm x 297mm)
   * - Font: Times New Roman, 14pt
   * - Line height: Single (1.15)
   * - Margins: Top 2.0 cm, Bottom 2.0 cm, Left 3.0 cm, Right 2.0 cm
   * - No 2-column tables
   */
  exportToWord(filename: string, title: string, htmlBody: string, schoolName?: string, customHeaderHtml?: string): void {
    const cleanTitle = normalizeVietnameseText(title);
    const cleanBody = normalizeVietnameseText(htmlBody);
    const cleanSchoolName = schoolName ? normalizeVietnameseText(schoolName) : '';

    const defaultHeaderHtml = `
      ${cleanSchoolName && cleanSchoolName.trim()
        ? `<p style="text-align: center; font-weight: bold; margin: 0; font-size: 13pt; text-transform: uppercase;">
            ${cleanSchoolName.trim()}
          </p>
          <p style="text-align: center; margin: 0; font-size: 12pt; font-style: italic;">
            Kế hoạch bài dạy theo Công văn 2345/BGDĐT-GDTH
          </p>`
        : `<p style="text-align: center; font-weight: bold; margin: 0; font-size: 13pt; text-transform: uppercase;">
            KẾ HOẠCH BÀI DẠY THEO CÔNG VĂN 2345/BGDĐT-GDTH
          </p>
          <p style="text-align: center; margin: 0; font-size: 12pt; font-style: italic;">
            Chương trình Giáo dục phổ thông 2018 &bull; Cấp Tiểu học
          </p>`}
      <p style="text-align: center; margin: 0; font-size: 11pt;">
        &mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;&mdash;
      </p>
      <h1>${cleanTitle}</h1>
    `;

    const renderedHeaderBox = customHeaderHtml || defaultHeaderHtml;

    const fileHeader = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office'
            xmlns:w='urn:schemas-microsoft-com:office:word'
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>${cleanTitle}</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
            <w:DoNotOptimizeForBrowser/>
          </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          @page WordSection1 {
            size: 210mm 297mm; /* Chuẩn A4 */
            margin: 20mm 20mm 20mm 30mm; /* Lề: Trên 2cm, Phải 2cm, Dưới 2cm, Trái 3cm */
            mso-header-margin: 36pt;
            mso-footer-margin: 36pt;
            mso-paper-source: 0;
          }
          div.WordSection1 {
            page: WordSection1;
          }
          body {
            font-family: 'Times New Roman', 'Liberation Serif', Times, serif;
            font-size: 14pt;
            line-height: 1.15;
            color: #000000;
            background: #ffffff;
            margin: 0;
            padding: 0;
            letter-spacing: normal;
          }
          h1, h2, h3, h4, p, span, li, div {
            font-family: 'Times New Roman', 'Liberation Serif', Times, serif;
            color: #000000;
            letter-spacing: normal;
            text-align: left;
            text-align-last: auto;
          }
          h1 {
            font-size: 16pt;
            font-weight: bold;
            text-align: center;
            margin-top: 10pt;
            margin-bottom: 6pt;
            text-transform: uppercase;
            letter-spacing: normal;
            page-break-after: avoid;
          }
          h2 {
            font-size: 14pt;
            font-weight: bold;
            margin-top: 14pt;
            margin-bottom: 6pt;
            text-transform: uppercase;
            letter-spacing: normal;
            page-break-after: avoid;
          }
          h3 {
            font-size: 14pt;
            font-weight: bold;
            margin-top: 10pt;
            margin-bottom: 4pt;
            letter-spacing: normal;
            page-break-after: avoid;
          }
          p, li {
            font-size: 14pt;
            line-height: 1.15;
            margin-top: 0;
            margin-bottom: 4pt;
            text-align: left;
            letter-spacing: normal;
          }
          ul {
            margin-top: 2pt;
            margin-bottom: 6pt;
            padding-left: 20pt;
          }
          .header-box {
            text-align: center;
            margin-bottom: 16pt;
          }
          .sub-info {
            font-size: 13pt;
            font-style: italic;
            text-align: center;
            margin-bottom: 14pt;
          }
          .activity-container {
            margin-top: 10pt;
            margin-bottom: 12pt;
            page-break-inside: avoid;
          }
          .teacher-item {
            margin-bottom: 3pt;
            text-indent: -15pt;
            padding-left: 15pt;
          }
          .student-item {
            margin-bottom: 3pt;
            text-indent: -15pt;
            padding-left: 25pt;
          }
        </style>
      </head>
      <body>
        <div class="WordSection1">
          <div class="header-box">
            ${renderedHeaderBox}
          </div>
          ${cleanBody}
          <div style="margin-top: 28pt; text-align: right; font-style: italic; font-size: 12pt;">
            Hệ sinh thái EDUNLS AI &bull; Kế hoạch bài dạy chuẩn CV 2345
          </div>
        </div>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff' + fileHeader], {
      type: 'application/msword;charset=utf-8',
    });

    const safeName = filename.endsWith('.doc') || filename.endsWith('.docx')
      ? filename
      : `${filename}.doc`;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = safeName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  /**
   * Direct PDF export using browser print engine with A4 vertical settings
   */
  exportToPdf(title: string, printableHtml: string): void {
    const cleanTitle = normalizeVietnameseText(title);
    const cleanHtml = normalizeVietnameseText(printableHtml);

    try {
      // Create hidden iframe for print to bypass iframe popup blocking safely
      let iframe = document.getElementById('edunls-print-iframe') as HTMLIFrameElement;
      if (!iframe) {
        iframe = document.createElement('iframe');
        iframe.id = 'edunls-print-iframe';
        iframe.style.position = 'fixed';
        iframe.style.right = '0';
        iframe.style.bottom = '0';
        iframe.style.width = '0';
        iframe.style.height = '0';
        iframe.style.border = '0';
        document.body.appendChild(iframe);
      }

      const doc = iframe.contentWindow?.document;
      if (!doc) {
        window.print();
        return;
      }

      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>${cleanTitle}</title>
          <style>
            @page {
              size: A4 portrait;
              margin: 20mm 20mm 20mm 30mm; /* Trên 2cm, Dưới 2cm, Phải 2cm, Trái 3cm */
            }
            body {
              font-family: 'Times New Roman', Times, serif;
              font-size: 14pt;
              line-height: 1.25;
              color: #000;
              background: #fff;
              margin: 0;
              padding: 0;
            }
            h1 {
              font-size: 16pt;
              font-weight: bold;
              text-align: center;
              margin-bottom: 8px;
              text-transform: uppercase;
            }
            h2 {
              font-size: 14pt;
              font-weight: bold;
              margin-top: 14px;
              margin-bottom: 6px;
              text-transform: uppercase;
            }
            h3 {
              font-size: 14pt;
              font-weight: bold;
              margin-top: 10px;
              margin-bottom: 4px;
            }
            p, li {
              font-size: 14pt;
              line-height: 1.25;
              margin-bottom: 4px;
              text-align: justify;
            }
            .activity-container {
              page-break-inside: avoid;
              margin-bottom: 12px;
            }
            @media print {
              .no-print { display: none !important; }
            }
          </style>
        </head>
        <body>
          ${cleanHtml}
        </body>
        </html>
      `);
      doc.close();

      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      }, 350);
    } catch {
      window.print();
    }
  },

  /**
   * Export raw plain text file (.txt) with UTF-8 BOM
   */
  exportToText(filename: string, content: string): void {
    const cleanContent = normalizeVietnameseText(content);
    const blob = new Blob(['\ufeff' + cleanContent], { type: 'text/plain;charset=utf-8' });
    const safeName = filename.endsWith('.txt') ? filename : `${filename}.txt`;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = safeName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },
};
