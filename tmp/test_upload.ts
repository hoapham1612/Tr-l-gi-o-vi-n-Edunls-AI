import fs from 'fs';

async function main() {
  console.log('=== KÍCH HOẠT KIỂM THỬ UPLOAD TỆP NHỊ PHÂN 34MB ===');
  const startTime = Date.now();

  const dummy34MB = Buffer.alloc(34 * 1024 * 1024, '%PDF-1.5 TEST 34MB PDF CONTENT FOR EDUNLS AI');
  const blob = new Blob([dummy34MB], { type: 'application/pdf' });

  const formData = new FormData();
  formData.append('title', 'SGK Tiếng Việt 1 Tập 1 (Kiểm thử 34MB)');
  formData.append('grade', '1');
  formData.append('subject', 'Tiếng Việt');
  formData.append('bookType', 'student_book');
  formData.append('textbookSeries', 'Kết nối tri thức với cuộc sống');
  formData.append('volume', 'tap_1');
  formData.append('file', blob, 'SGK_Tieng_Viet_1_Tap_1_Test34MB.pdf');

  const res = await fetch('http://localhost:3000/api/textbooks/upload', {
    method: 'POST',
    body: formData,
  });

  const durationMs = Date.now() - startTime;
  const text = await res.text();
  console.log(`UPLOAD STATUS: ${res.status} (Thời gian xử lý: ${durationMs} ms)`);
  console.log('UPLOAD RESPONSE:', text);

  try {
    const data = JSON.parse(text);
    if (data.success && data.document) {
      console.log('✓ Stage 1 THÀNH CÔNG: Tệp đã lưu:', data.document.filePath);
      console.log('✓ SHA-256 Hash:', data.document.fileHash);
      console.log('✓ Dung lượng ghi nhận:', data.document.fileSizeText);

      console.log('\n=== KÍCH HOẠT STAGE 2: LẬP CHỈ MỤC MÔN HỌC BẮT ĐẦU ===');
      const indexRes = await fetch(`http://localhost:3000/api/textbooks/${data.document.id}/index`, {
        method: 'POST',
      });
      console.log(`INDEX STATUS: ${indexRes.status}`);
      console.log('INDEX RESPONSE:', await indexRes.text());
    }
  } catch (err: any) {
    console.error('Parse error:', err);
  }
}

main().catch(console.error);
