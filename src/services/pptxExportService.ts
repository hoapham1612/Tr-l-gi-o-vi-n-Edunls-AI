import pptxgen from 'pptxgenjs';
import { SlideDocument, SlideItem } from '../types';
import { SLIDE_THEMES, getCute3DCharacterSvg, getSlideIllustrationSvg } from '../data/powerpointThemes';

function svgToBase64(svg: string): string {
  try {
    if (typeof window !== 'undefined' && typeof window.btoa === 'function') {
      return `data:image/svg+xml;base64,${window.btoa(unescape(encodeURIComponent(svg)))}`;
    }
    if (typeof Buffer !== 'undefined') {
      return `data:image/svg+xml;base64,${Buffer.from(svg, 'utf-8').toString('base64')}`;
    }
  } catch {
    // fallback
  }
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Converts an SVG string into a PNG data URI using an offscreen HTML canvas.
 * This guarantees 100% compatibility with PptxGenJS across PowerPoint versions.
 */
export async function svgToPngDataUri(svgString: string, width = 600, height = 600): Promise<string> {
  return new Promise((resolve) => {
    try {
      if (typeof document === 'undefined') {
        resolve(svgToBase64(svgString));
        return;
      }
      const img = new Image();
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUri = canvas.toDataURL('image/png');
          URL.revokeObjectURL(url);
          resolve(dataUri);
        } else {
          URL.revokeObjectURL(url);
          resolve(svgToBase64(svgString));
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(svgToBase64(svgString));
      };

      img.src = url;
    } catch {
      resolve(svgToBase64(svgString));
    }
  });
}

export class PptxExportService {
  /**
   * Generates and triggers browser download of an authentic .pptx presentation file.
   */
  public async exportSlideDocumentToPptx(doc: SlideDocument): Promise<boolean> {
    const pptx = new pptxgen();

    // 1. Configure presentation metadata & 16:9 widescreen layout
    pptx.title = doc.title || 'Bài giảng PowerPoint EDUNLS AI';
    pptx.subject = `${doc.subject} - Lớp ${doc.grade}`;
    pptx.author = 'EDUNLS AI – Trợ lý Giáo viên Tiểu học';
    pptx.company = 'Bộ Giáo dục và Đào tạo';
    pptx.layout = 'LAYOUT_16x9'; // 10 x 5.625 inches

    const themeKey = doc.themeBackground || doc.theme || 'school_supplies';
    const globalTheme = (themeKey && SLIDE_THEMES[themeKey]) || SLIDE_THEMES.school_supplies;

    // 2. Iterate through each slide in the approved document
    for (const slideItem of doc.slides) {
      const pptxSlide = pptx.addSlide();
      const itemThemeKey = slideItem.themeBackground || slideItem.backgroundTheme;
      const slideTheme = (itemThemeKey && SLIDE_THEMES[itemThemeKey]) || globalTheme;

      // A. Slide Background Image (Image 1)
      try {
        pptxSlide.background = { path: '/assets/aistudio/image_f70134a5.png' };
      } catch {
        pptxSlide.background = { color: slideTheme.pptxBgColor || 'F0F7FF' };
      }

      // B. Top Decorative Header Strip
      pptxSlide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: '100%',
        h: 0.22,
        fill: { color: slideTheme.primaryColor.replace('#', '') },
      });

      // Stage / Category Badge (Top Left)
      const stageColor =
        slideItem.part === 'part1_review'
          ? '2563EB'
          : slideItem.part === 'part3_consolidation'
          ? '059669'
          : '7C3AED';

      pptxSlide.addShape(pptx.ShapeType.roundRect, {
        x: 0.6,
        y: 0.35,
        w: 2.4,
        h: 0.42,
        fill: { color: stageColor },
        rectRadius: 0.2,
      });

      pptxSlide.addText(slideItem.stage.toUpperCase(), {
        x: 0.6,
        y: 0.35,
        w: 2.4,
        h: 0.42,
        color: 'FFFFFF',
        fontSize: 11,
        bold: true,
        align: 'center',
        valign: 'middle',
      });

      // Slide Number Indicator (Top Right)
      pptxSlide.addText(`Trang ${slideItem.slideNumber} / ${doc.slides.length}`, {
        x: 7.2,
        y: 0.35,
        w: 2.2,
        h: 0.42,
        color: '64748B',
        fontSize: 10,
        bold: true,
        align: 'right',
        valign: 'middle',
      });

      // C. Central White Content Container Card (占 80-85% Diện tích, bo góc mềm mại)
      pptxSlide.addShape(pptx.ShapeType.roundRect, {
        x: 0.6,
        y: 0.9,
        w: 8.8,
        h: 4.15,
        fill: { color: 'FFFFFF' },
        line: { color: 'CBD5E1', width: 1.5, dashType: 'dash' },
        rectRadius: 0.25,
      });

      // Slide Title inside White Card
      pptxSlide.addText(slideItem.title, {
        x: 0.9,
        y: 1.05,
        w: 8.2,
        h: 0.65,
        color: slideTheme.primaryColor.replace('#', ''),
        fontSize: 18,
        bold: true,
        fontFace: 'Arial',
        valign: 'top',
      });

      if (slideItem.subtitle) {
        pptxSlide.addText(slideItem.subtitle, {
          x: 0.9,
          y: 1.62,
          w: 8.2,
          h: 0.35,
          color: '64748B',
          fontSize: 11,
          italic: true,
          fontFace: 'Arial',
        });
      }

      // D. Authentic Educational Illustration / 3D Pedagogical Scene
      let illustrationPngDataUri = slideItem.imageData;

      if (!illustrationPngDataUri) {
        // Resolve authentic pedagogical illustration SVG (with real objects & geometric shapes)
        const illustrationSvg = getSlideIllustrationSvg(slideItem, doc);
        // Rasterize to high-res PNG (800x550) for crisp, lossless PowerPoint embedding
        illustrationPngDataUri = await svgToPngDataUri(illustrationSvg, 800, 550);
      }

      // E. Render Layouts based on Slide Type
      if ((slideItem.layout === 'question_card' || slideItem.layout === 'quiz_card') && slideItem.question) {
        // Question Card Layout: Real Educational Illustration on Left, Question & Options on Right
        if (illustrationPngDataUri) {
          pptxSlide.addImage({
            data: illustrationPngDataUri,
            x: 0.9,
            y: 1.85,
            w: 4.4,
            h: 3.1,
          });
        }

        // Question Box on Right Side
        pptxSlide.addShape(pptx.ShapeType.roundRect, {
          x: 5.5,
          y: 1.85,
          w: 3.7,
          h: 0.95,
          fill: { color: 'FEF3C7' },
          line: { color: 'F59E0B', width: 1.5 },
          rectRadius: 0.15,
        });

        pptxSlide.addText(`❓ ${slideItem.question.questionText}`, {
          x: 5.65,
          y: 1.9,
          w: 3.4,
          h: 0.85,
          color: '78350F',
          fontSize: 11,
          bold: true,
          fontFace: 'Arial',
          valign: 'middle',
        });

        // Question Options A / B / C as Separate Editable PowerPoint Objects
        let optY = 2.92;
        slideItem.question.options.forEach((opt) => {
          const isCorrect =
            opt.includes(slideItem.question?.correctAnswer || '') ||
            opt.includes('✓') ||
            opt.includes('ĐÁP ÁN ĐÚNG');
          pptxSlide.addShape(pptx.ShapeType.roundRect, {
            x: 5.5,
            y: optY,
            w: 3.7,
            h: 0.44,
            fill: { color: isCorrect ? 'DCFCE7' : 'F8FAFC' },
            line: { color: isCorrect ? '22C55E' : 'CBD5E1', width: 1.2 },
            rectRadius: 0.1,
          });

          pptxSlide.addText(opt, {
            x: 5.65,
            y: optY,
            w: 3.4,
            h: 0.44,
            color: isCorrect ? '166534' : '1E293B',
            fontSize: 10.5,
            bold: isCorrect,
            fontFace: 'Arial',
            valign: 'middle',
          });

          optY += 0.52;
        });
      } else if (slideItem.layout === 'game_board' && slideItem.game) {
        // Game Board Layout: 3D Lake Scene on Left, Game Tasks & Fish Choices on Right
        if (illustrationPngDataUri) {
          pptxSlide.addImage({
            data: illustrationPngDataUri,
            x: 0.9,
            y: 1.85,
            w: 4.4,
            h: 3.1,
          });
        }

        // Game Header Card on Right
        pptxSlide.addShape(pptx.ShapeType.roundRect, {
          x: 5.5,
          y: 1.85,
          w: 3.7,
          h: 0.8,
          fill: { color: 'EEF2FF' },
          line: { color: '6366F1', width: 1.5 },
          rectRadius: 0.15,
        });

        pptxSlide.addText(`🎮 ${slideItem.game.name}\n${slideItem.game.taskPrompt}`, {
          x: 5.65,
          y: 1.88,
          w: 3.4,
          h: 0.74,
          color: '3730A3',
          fontSize: 11,
          bold: true,
          fontFace: 'Arial',
          valign: 'middle',
        });

        // 3 Fish Choice Cards
        let itemY = 2.78;
        slideItem.game.items.forEach((item, idx) => {
          pptxSlide.addShape(pptx.ShapeType.roundRect, {
            x: 5.5,
            y: itemY,
            w: 3.7,
            h: 0.44,
            fill: { color: item.isCorrect ? 'DCFCE7' : 'F1F5F9' },
            line: { color: item.isCorrect ? '16A34A' : '94A3B8', width: 1.2 },
            rectRadius: 0.1,
          });

          pptxSlide.addText(`Lựa chọn ${idx + 1}: ${item.label}`, {
            x: 5.65,
            y: itemY,
            w: 3.4,
            h: 0.44,
            color: item.isCorrect ? '15803D' : '334155',
            fontSize: 10,
            bold: item.isCorrect,
            fontFace: 'Arial',
            valign: 'middle',
          });

          itemY += 0.5;
        });

        // Online Game Link on Game Slide ONLY (Not repeated on other slides)
        const gameLink = slideItem.onlineGame || slideItem.onlineGameLink || doc.onlineGameLink;
        if (gameLink) {
          pptxSlide.addShape(pptx.ShapeType.roundRect, {
            x: 5.5,
            y: 4.35,
            w: 3.7,
            h: 0.38,
            fill: { color: 'F3E8FF' },
            line: { color: 'A855F7', width: 1 },
            rectRadius: 0.08,
          });

          pptxSlide.addText(`🔗 Mở trò chơi trực tuyến: ${gameLink.title}`, {
            x: 5.6,
            y: 4.35,
            w: 3.5,
            h: 0.38,
            color: '7E22CE',
            fontSize: 9,
            bold: true,
            hyperlink: { url: gameLink.url },
            valign: 'middle',
          });
        }
      } else if (slideItem.layout === 'image_observation') {
        // Image Observation Layout: Large Educational Image on Left, Observation Box on Right
        if (illustrationPngDataUri) {
          pptxSlide.addImage({
            data: illustrationPngDataUri,
            x: 0.9,
            y: 1.8,
            w: 4.8,
            h: 3.1,
          });
        }

        // Observation Box on Right
        pptxSlide.addShape(pptx.ShapeType.roundRect, {
          x: 5.9,
          y: 1.8,
          w: 3.3,
          h: 3.1,
          fill: { color: 'F8FAFC' },
          line: { color: 'CBD5E1', width: 1.2 },
          rectRadius: 0.15,
        });

        const bulletObjects = slideItem.bullets.map((b) => ({
          text: b,
          options: {
            bullet: true,
            color: '1E293B',
            fontSize: 11,
            fontFace: 'Arial',
            spacingAfter: 10,
          },
        }));

        pptxSlide.addText(bulletObjects, {
          x: 6.05,
          y: 1.95,
          w: 3.0,
          h: 2.8,
          valign: 'top',
        });
      } else {
        // Standard Content Layout: Bullets on Left, Educational Scene Illustration on Right
        const bulletObjects = slideItem.bullets.map((b) => ({
          text: b,
          options: {
            bullet: true,
            color: '1E293B',
            fontSize: 12,
            fontFace: 'Arial',
            spacingAfter: 12,
          },
        }));

        pptxSlide.addText(bulletObjects, {
          x: 0.9,
          y: 2.05,
          w: 4.1,
          h: 2.8,
          valign: 'top',
        });

        // Prominent 3D Educational Scene Illustration on Right
        if (illustrationPngDataUri) {
          pptxSlide.addImage({
            data: illustrationPngDataUri,
            x: 5.2,
            y: 1.8,
            w: 4.0,
            h: 3.1,
          });
        }
      }

      // G. Slide Footer (School branding & copyright)
      pptxSlide.addText('EDUNLS AI • Hệ thống Soạn Bài giảng & Giáo án Chuẩn Tiểu học', {
        x: 0.6,
        y: 5.15,
        w: 8.8,
        h: 0.3,
        color: '94A3B8',
        fontSize: 9,
        italic: true,
        align: 'left',
      });

      // H. Teacher Speech Script in PowerPoint Speaker Notes!
      // This allows teachers to see their pedagogical speaking script right inside PowerPoint!
      const speakerNotes = [
        `[KỊCH BẢN GIÁO VIÊN NÓI - SLIDE ${slideItem.slideNumber}]:`,
        slideItem.teacherScript,
        '',
        slideItem.interactiveActivity ? `[HOẠT ĐỘNG TƯƠNG TÁC]: ${slideItem.interactiveActivity}` : '',
        slideItem.visualPrompt ? `[GỢI Ý HÌNH MINH HỌA]: ${slideItem.visualPrompt}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      pptxSlide.addNotes(speakerNotes);
    }

    // 3. Generate sanitized filename and trigger download
    const safeTopic = (doc.lessonTopic || 'Bai_giang')
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .trim()
      .replace(/\s+/g, '_');
    const safeSubject = (doc.subject || 'Mon_hoc').replace(/\s+/g, '_');
    const fileName = `Bai_giang_${safeSubject}_Lop_${doc.grade}_${safeTopic}.pptx`;

    await pptx.writeFile({ fileName });
    return true;
  }
}

export const pptxExportService = new PptxExportService();
