import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import PptxGenJS from 'pptxgenjs';
import { ASSIGNMENT_CONTENT } from '../src/data/assignmentData';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_FILE = path.join(
  ROOT,
  'public',
  'downloads',
  'Whole_of_Government_Indirect_Tax_Crimes_Presentation_UUM.pptx',
);
const THUMB_DIR = '/tmp/pptx_thumbs';

const NAVY = '082B59';
const GOLD = 'E7B82E';
const PAPER = 'F4F7FB';
const INK = '14243B';
const MUTED = '4D6078';
const LINE = 'DCE5F0';
const WHITE = 'FFFFFF';

function resolveLocalAsset(publicOrSrcUrl: string): string | null {
  let srcPath: string | null = null;
  if (publicOrSrcUrl.startsWith('/src/')) {
    const p = path.join(ROOT, publicOrSrcUrl.slice(1));
    if (fs.existsSync(p)) srcPath = p;
  } else if (publicOrSrcUrl.startsWith('/assets/')) {
    const p = path.join(ROOT, 'public', publicOrSrcUrl.slice(1));
    if (fs.existsSync(p)) srcPath = p;
  }
  if (!srcPath) return null;

  fs.mkdirSync(THUMB_DIR, { recursive: true });
  const ext = path.extname(srcPath).toLowerCase();
  const base = path.basename(srcPath, ext);
  const outExt = ext === '.png' ? '.png' : '.jpg';
  const thumbPath = path.join(THUMB_DIR, `${base}${outExt}`);
  if (!fs.existsSync(thumbPath)) {
    try {
      if (outExt === '.jpg') {
        execFileSync('convert', [
          srcPath,
          '-resize',
          '800x800>',
          '-quality',
          '76',
          '-strip',
          thumbPath,
        ]);
      } else {
        execFileSync('convert', [
          srcPath,
          '-resize',
          '420x420>',
          '-strip',
          thumbPath,
        ]);
      }
    } catch {
      return srcPath;
    }
  }
  return thumbPath;
}

async function main() {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
  pptx.author = 'UUM BKAT5073 Group 4';
  pptx.company = 'Universiti Utara Malaysia';
  pptx.subject = ASSIGNMENT_CONTENT.assignmentTopic;
  pptx.title = `${ASSIGNMENT_CONTENT.assignmentTopic} — UUM Group 4`;

  const crestPath = resolveLocalAsset(ASSIGNMENT_CONTENT.uumCrestSrc);
  const logoPath = resolveLocalAsset(ASSIGNMENT_CONTENT.uumLogoSrc);

  // Title / Cover Slide
  const cover = pptx.addSlide();
  cover.background = { color: PAPER };
  cover.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 1.05,
    fill: { color: NAVY },
    line: { color: NAVY },
  });
  cover.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 1.05,
    w: 13.333,
    h: 0.08,
    fill: { color: GOLD },
    line: { color: GOLD },
  });
  if (logoPath) {
    cover.addImage({
      path: logoPath,
      x: 0.65,
      y: 0.14,
      w: 2.15,
      h: 0.78,
      sizing: { type: 'contain', w: 2.15, h: 0.78 },
    });
  }
  cover.addText('BKAT5073 · INDIRECT TAX AUDIT & INVESTIGATION · GROUP 4', {
    x: 3.1,
    y: 0.34,
    w: 9.6,
    h: 0.4,
    fontSize: 13,
    bold: true,
    color: GOLD,
    align: 'right',
    fontFace: 'Segoe UI',
  });

  cover.addText(ASSIGNMENT_CONTENT.assignmentTopic, {
    x: 0.65,
    y: 1.65,
    w: 8.1,
    h: 2.0,
    fontSize: 32,
    bold: true,
    color: NAVY,
    fontFace: 'Segoe UI',
    valign: 'top',
  });

  cover.addText(
    'Strengthening Malaysia’s multi-agency enforcement from policy coordination to lawful conviction — 20-Minute Group Presentation.',
    {
      x: 0.65,
      y: 3.75,
      w: 8.0,
      h: 0.9,
      fontSize: 15,
      color: MUTED,
      fontFace: 'Segoe UI',
    },
  );

  // Assignment Details card on right
  cover.addShape(pptx.ShapeType.roundRect, {
    x: 9.0,
    y: 1.65,
    w: 3.7,
    h: 4.5,
    fill: { color: WHITE },
    line: { color: GOLD, width: 2 },
    rectRadius: 0.08,
  });
  cover.addText('ASSIGNMENT DETAILS', {
    x: 9.25,
    y: 1.88,
    w: 3.2,
    h: 0.35,
    fontSize: 11,
    bold: true,
    color: '98720A',
    fontFace: 'Segoe UI',
  });
  cover.addText(
    [
      { text: 'University\n', options: { bold: true, fontSize: 10, color: '98720A' } },
      { text: 'Universiti Utara Malaysia (UUM)\n\n', options: { bold: true, fontSize: 12, color: NAVY } },
      { text: 'Course\n', options: { bold: true, fontSize: 10, color: '98720A' } },
      { text: 'BKAT5073 – Indirect Tax Audit & Investigation\n\n', options: { bold: true, fontSize: 12, color: NAVY } },
      { text: 'Course Lecturer\n', options: { bold: true, fontSize: 10, color: '98720A' } },
      { text: 'Assoc. Prof. Dr. Idawati Binti Ibrahim\n\n', options: { bold: true, fontSize: 12, color: NAVY } },
      { text: 'Presenters (20 Mins · 5 Mins Each)\n', options: { bold: true, fontSize: 10, color: '98720A' } },
      {
        text: '1. Abdirizak Mohamed Salad\n2. Ahmednour Koosaar Dirie\n3. Sakarie Khalid Abdirahman\n4. Deeq Ahmed Mohamed',
        options: { bold: true, fontSize: 11, color: NAVY },
      },
    ],
    {
      x: 9.25,
      y: 2.3,
      w: 3.25,
      h: 3.65,
      fontFace: 'Segoe UI',
      valign: 'top',
    },
  );

  cover.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 6.95,
    w: 13.333,
    h: 0.55,
    fill: { color: NAVY },
    line: { color: NAVY },
  });
  cover.addText(
    'Universiti Utara Malaysia · College of Business · School of Accounting · Group 4',
    {
      x: 0.65,
      y: 7.05,
      w: 12.0,
      h: 0.35,
      fontSize: 11,
      color: WHITE,
      fontFace: 'Segoe UI',
    },
  );

  // Content slides 1-12
  for (const s of ASSIGNMENT_CONTENT.slides) {
    const slide = pptx.addSlide();
    slide.background = { color: PAPER };

    // Top bar
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 13.333,
      h: 0.88,
      fill: { color: NAVY },
      line: { color: NAVY },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0.88,
      w: 13.333,
      h: 0.06,
      fill: { color: GOLD },
      line: { color: GOLD },
    });

    if (crestPath) {
      slide.addImage({
        path: crestPath,
        x: 0.45,
        y: 0.14,
        w: 0.58,
        h: 0.58,
        sizing: { type: 'contain', w: 0.58, h: 0.58 },
      });
    }

    slide.addText(ASSIGNMENT_CONTENT.assignmentTopic, {
      x: 1.18,
      y: 0.18,
      w: 7.8,
      h: 0.5,
      fontSize: 13,
      bold: true,
      color: GOLD,
      fontFace: 'Segoe UI',
    });

    slide.addText(
      `Slide ${s.slideNumber} of ${ASSIGNMENT_CONTENT.slides.length}  |  ${s.timeWindow}  |  ${s.presenterRole}`,
      {
        x: 8.6,
        y: 0.22,
        w: 4.25,
        h: 0.42,
        fontSize: 11,
        bold: true,
        color: WHITE,
        align: 'right',
        fontFace: 'Segoe UI',
      },
    );

    // Main left card
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.5,
      y: 1.2,
      w: 7.9,
      h: 5.55,
      fill: { color: WHITE },
      line: { color: LINE, width: 1 },
      rectRadius: 0.08,
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.5,
      y: 1.2,
      w: 7.9,
      h: 0.08,
      fill: { color: GOLD },
      line: { color: GOLD },
    });

    slide.addText(`${s.presenterRole.toUpperCase()} · ${s.presenterName.toUpperCase()}`, {
      x: 0.8,
      y: 1.42,
      w: 7.3,
      h: 0.3,
      fontSize: 10.5,
      bold: true,
      color: '98720A',
      fontFace: 'Segoe UI',
    });

    slide.addText(s.title, {
      x: 0.8,
      y: 1.72,
      w: 7.3,
      h: 0.72,
      fontSize: 22,
      bold: true,
      color: NAVY,
      fontFace: 'Segoe UI',
    });

    const bulletItems = s.bullets.map((b) => ({
      text: b,
      options: {
        bullet: true,
        fontSize: 13.5,
        color: INK,
        paraSpaceAfter: 8,
      },
    }));

    slide.addText(bulletItems, {
      x: 0.8,
      y: 2.52,
      w: 7.3,
      h: 3.1,
      fontFace: 'Segoe UI',
      valign: 'top',
    });

    // Key takeaway callout
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.8,
      y: 5.72,
      w: 0.08,
      h: 0.82,
      fill: { color: GOLD },
      line: { color: GOLD },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.88,
      y: 5.72,
      w: 7.22,
      h: 0.82,
      fill: { color: PAPER },
      line: { color: LINE, width: 0.5 },
    });
    slide.addText(
      [
        { text: 'Key takeaway: ', options: { bold: true, color: NAVY } },
        { text: s.keyTakeaway, options: { color: INK } },
      ],
      {
        x: 1.04,
        y: 5.8,
        w: 6.95,
        h: 0.68,
        fontSize: 11.5,
        fontFace: 'Segoe UI',
        valign: 'middle',
      },
    );

    // Right image panel
    const imgPath = resolveLocalAsset(s.imageSrc);
    if (imgPath) {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 8.65,
        y: 1.2,
        w: 4.18,
        h: 5.55,
        fill: { color: WHITE },
        line: { color: LINE, width: 1 },
        rectRadius: 0.08,
      });
      slide.addImage({
        path: imgPath,
        x: 8.85,
        y: 1.45,
        w: 3.78,
        h: 3.85,
        sizing: { type: 'cover', w: 3.78, h: 3.85 },
      });
      slide.addText(s.imageAlt, {
        x: 8.85,
        y: 5.5,
        w: 3.78,
        h: 0.9,
        fontSize: 11.5,
        color: MUTED,
        align: 'center',
        valign: 'middle',
        fontFace: 'Segoe UI',
      });
    }

    // Footer
    slide.addText(
      `Universiti Utara Malaysia · BKAT5073 · Presenter: ${s.presenterName}`,
      {
        x: 0.5,
        y: 6.98,
        w: 12.33,
        h: 0.35,
        fontSize: 10,
        color: MUTED,
        fontFace: 'Segoe UI',
      },
    );
  }

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  await pptx.writeFile({ fileName: OUT_FILE });
  const stat = fs.statSync(OUT_FILE);
  console.log(`Generated ${OUT_FILE} (${stat.size} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
