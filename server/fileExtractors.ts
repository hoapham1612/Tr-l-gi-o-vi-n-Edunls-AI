import fs from 'fs';
import path from 'path';
import mammoth from 'mammoth';
import * as XLSX from 'xlsx';
import AdmZip from 'adm-zip';

export interface FileContentResult {
  textContent?: string;
  inlineData?: {
    data: string;
    mimeType: string;
  };
  format: 'DOCX' | 'DOC' | 'PDF' | 'XLSX' | 'XLS' | 'TXT' | 'IMAGE' | 'UNKNOWN';
  rawBuffer?: Buffer;
  tableDetails?: string;
}

/**
 * Parses deep table structures from DOCX XML, tracking cell coordinates,
 * gridSpan (horizontal merges), and vMerge (vertical merges) without cross-contaminating rows.
 */
export function extractTablesFromDocxXml(buffer: Buffer): string {
  try {
    const zip = new AdmZip(buffer);
    const entry = zip.getEntry('word/document.xml');
    if (!entry) return '';
    const xml = entry.getData().toString('utf-8');

    const tableMatches = xml.match(/<w:tbl[\s\S]*?<\/w:tbl>/g);
    if (!tableMatches || tableMatches.length === 0) return '';

    const tablesOutput: string[] = [];

    tableMatches.forEach((tableXml, tblIdx) => {
      const rowMatches = tableXml.match(/<w:tr[\s\S]*?<\/w:tr>/g) || [];
      const rowsData: string[] = [];
      const verticalMergeTracker: Record<number, string> = {};

      rowMatches.forEach((rowXml, rIdx) => {
        const cellMatches = rowXml.match(/<w:tc[\s\S]*?<\/w:tc>/g) || [];
        const rowCells: string[] = [];
        let colIdx = 0;

        cellMatches.forEach((cellXml) => {
          // Horizontal span
          const spanMatch = cellXml.match(/<w:gridSpan[^>]*w:val="(\d+)"/);
          const colSpan = spanMatch ? parseInt(spanMatch[1], 10) : 1;

          // Vertical merge
          const isVMergeRestart = /<w:vMerge[^>]*w:val="restart"/.test(cellXml);
          const isVMergeCont = /<w:vMerge(?:\/>|\s*\/>|\s+[^>]*\/>)/.test(cellXml) && !isVMergeRestart;

          // Extract inner text
          const textMatches = cellXml.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || [];
          let cellText = textMatches
            .map((t) => t.replace(/<w:t[^>]*>|<\/w:t>/g, ''))
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();

          if (isVMergeRestart) {
            verticalMergeTracker[colIdx] = cellText;
          } else if (isVMergeCont) {
            cellText = verticalMergeTracker[colIdx]
              ? `[Kế thừa ô gộp dọc từ hàng trên: ${verticalMergeTracker[colIdx]}]`
              : '[Ô gộp dọc]';
          } else {
            delete verticalMergeTracker[colIdx];
          }

          rowCells.push(cellText || '-');

          for (let s = 1; s < colSpan; s++) {
            rowCells.push(`[Ô gộp ngang cùng Cột ${colIdx + 1}]`);
          }
          colIdx += colSpan;
        });

        if (rowCells.length > 0) {
          const rowStr = rowCells.map((c, i) => `[Cột ${i + 1}]: ${c}`).join(' | ');
          rowsData.push(`Dòng ${rIdx + 1}: ${rowStr}`);
        }
      });

      tablesOutput.push(`=== BẢNG WORD #${tblIdx + 1} (Chi tiết ô & ô gộp từng dòng) ===\n${rowsData.join('\n')}`);
    });

    return tablesOutput.join('\n\n');
  } catch (err: any) {
    console.warn('Lỗi phân tích XML bảng docx:', err);
    return '';
  }
}

export async function parseFileBufferForAi(
  buffer: Buffer,
  originalName: string,
  mimeType?: string
): Promise<FileContentResult> {
  const ext = path.extname(originalName || '').toLowerCase();
  const mime = (mimeType || '').toLowerCase();

  if (ext === '.docx' || mime.includes('wordprocessingml.document')) {
    try {
      const htmlResult = await mammoth.convertToHtml({ buffer });
      const textResult = await mammoth.extractRawText({ buffer });
      const xmlTables = extractTablesFromDocxXml(buffer);

      let combined = '';
      if (xmlTables) {
        combined += `${xmlTables}\n\n`;
      }
      if (htmlResult.value && htmlResult.value.includes('<table')) {
        combined += `=== CẤU TRÚC BẢNG HTML (ROWSPAN & COLSPAN) ===\n${htmlResult.value}\n\n`;
      }
      combined += `=== TOÀN VĂN BẢN DOCX ĐỌC ĐƯỢC ===\n${textResult.value || ''}`;

      return {
        textContent: combined,
        format: 'DOCX',
        rawBuffer: buffer,
        tableDetails: xmlTables,
      };
    } catch (err: any) {
      console.warn('Lỗi phân tích tệp DOCX:', err);
      const raw = buffer.toString('utf-8');
      return {
        textContent: raw.slice(0, 50000),
        format: 'DOCX',
        rawBuffer: buffer,
      };
    }
  }

  if (ext === '.doc' || mime === 'application/msword') {
    try {
      const htmlResult = await mammoth.convertToHtml({ buffer });
      const textResult = await mammoth.extractRawText({ buffer });
      const text = textResult.value || htmlResult.value || '';
      return {
        textContent: text || 'Tệp .doc nhị phân cũ. Đề xuất chuyển đổi sang .docx để phân tích bảng chính xác nhất.',
        format: 'DOC',
        rawBuffer: buffer,
      };
    } catch {
      return {
        textContent: 'Tệp định dạng .doc nhị phân cũ (Word 97-2003). Vui lòng lưu tệp dưới định dạng .docx trên Microsoft Word để đảm bảo cấu trúc bảng và ô gộp được đọc chuẩn 100%.',
        format: 'DOC',
        rawBuffer: buffer,
      };
    }
  }

  if (ext === '.xlsx' || ext === '.xls' || mime.includes('spreadsheetml') || mime.includes('ms-excel')) {
    try {
      const workbook = XLSX.read(buffer, { type: 'buffer' });
      const sheetTexts: string[] = [];

      workbook.SheetNames.forEach((sheetName) => {
        const sheet = workbook.Sheets[sheetName];
        if (sheet) {
          const csv = XLSX.utils.sheet_to_csv(sheet);
          if (csv && csv.trim().length > 0) {
            sheetTexts.push(`--- BẢNG TÍNH EXCEL: [${sheetName}] ---\n${csv}`);
          }
        }
      });

      return {
        textContent: sheetTexts.join('\n\n') || 'Bảng tính Excel không có dữ liệu ô.',
        format: ext === '.xlsx' ? 'XLSX' : 'XLS',
        rawBuffer: buffer,
      };
    } catch (err: any) {
      console.warn('XLSX parsing error:', err);
      return {
        textContent: `Lỗi đọc bảng tính Excel: ${err.message}`,
        format: ext === '.xlsx' ? 'XLSX' : 'XLS',
        rawBuffer: buffer,
      };
    }
  }

  if (ext === '.pdf' || mime === 'application/pdf') {
    return {
      inlineData: {
        data: buffer.toString('base64'),
        mimeType: 'application/pdf',
      },
      format: 'PDF',
      rawBuffer: buffer,
    };
  }

  if (ext === '.jpg' || ext === '.jpeg' || mime === 'image/jpeg') {
    return {
      inlineData: {
        data: buffer.toString('base64'),
        mimeType: 'image/jpeg',
      },
      format: 'IMAGE',
      rawBuffer: buffer,
    };
  }

  if (ext === '.png' || mime === 'image/png') {
    return {
      inlineData: {
        data: buffer.toString('base64'),
        mimeType: 'image/png',
      },
      format: 'IMAGE',
      rawBuffer: buffer,
    };
  }

  if (ext === '.webp' || ext === '.gif' || mime.startsWith('image/')) {
    return {
      inlineData: {
        data: buffer.toString('base64'),
        mimeType: mime.startsWith('image/') ? mime : `image/${ext.replace('.', '') || 'png'}`,
      },
      format: 'IMAGE',
      rawBuffer: buffer,
    };
  }

  if (ext === '.txt' || mime.startsWith('text/')) {
    return {
      textContent: buffer.toString('utf-8'),
      format: 'TXT',
      rawBuffer: buffer,
    };
  }

  return {
    textContent: buffer.toString('utf-8').slice(0, 50000),
    format: 'UNKNOWN',
    rawBuffer: buffer,
  };
}

export async function parseFileForAi(filePath: string, originalName: string): Promise<FileContentResult> {
  const buffer = fs.readFileSync(filePath);
  return parseFileBufferForAi(buffer, originalName);
}
