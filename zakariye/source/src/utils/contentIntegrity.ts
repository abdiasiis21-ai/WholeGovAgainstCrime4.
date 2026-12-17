import type { AssignmentContent, PresentationSlide } from '../data/assignmentData';

export interface IntegrityCheckResult {
  valid: boolean;
  errors: string[];
}

export const EXPECTED_MEMBER_ORDER = [
  'Abdirizak Mohamed Salad',
  'Ahmednour Koosaar Dirie',
  'Sakarie Khalid Abdirahman',
  'Deeq Ahmed Mohamed',
] as const;

export const EXPECTED_GATE_TITLES = [
  'DETECT',
  'SHARE',
  'INVESTIGATE',
  'PROSECUTE',
  'RECOVER',
] as const;

export const EXPECTED_OECD_CODES = [2, 5, 6, 8] as const;

export function getSlideIndexForPresenter(
  slides: PresentationSlide[],
  presenterOrder: number,
): number {
  const idx = slides.findIndex((s) => s.presenterOrder === presenterOrder);
  return idx >= 0 ? idx : 0;
}

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return Math.max(0, Math.min(totalSlides - 1, index));
}

export function validateAssignmentContent(
  content: AssignmentContent,
): IntegrityCheckResult {
  const errors: string[] = [];

  // 1. OECD principles strictly 2, 5, 6, and 8 only
  const codes = content.framework.principles.map((p) => p.code);
  if (
    codes.length !== EXPECTED_OECD_CODES.length ||
    !EXPECTED_OECD_CODES.every((expected, idx) => codes[idx] === expected)
  ) {
    errors.push(
      `Expected OECD principles [2, 5, 6, 8], got [${codes.join(', ')}]`,
    );
  }

  // 2. Group members exact order and exact names
  const names = content.team.members.map((m) => m.name);
  if (
    names.length !== EXPECTED_MEMBER_ORDER.length ||
    !EXPECTED_MEMBER_ORDER.every((expected, idx) => names[idx] === expected)
  ) {
    errors.push(
      `Team members must match exact order: ${EXPECTED_MEMBER_ORDER.join(', ')}`,
    );
  }

  content.team.members.forEach((m, idx) => {
    if (!m.imageSrc || m.imageSrc.trim().length === 0) {
      errors.push(`Missing imageSrc for member ${idx + 1} (${m.name})`);
    }
    const targetSlide = content.slides[m.startSlideIndex];
    if (!targetSlide || targetSlide.presenterOrder !== m.order) {
      errors.push(
        `Member ${m.name} startSlideIndex ${m.startSlideIndex} does not match presenterOrder ${m.order}`,
      );
    }
  });

  // 3. Lecturer verification (must match requested title & photo)
  if (content.team.lecturer.name !== 'Assoc. Prof. Dr. Idawati Binti Ibrahim') {
    errors.push(`Unexpected lecturer name: ${content.team.lecturer.name}`);
  }
  if (!content.team.lecturer.imageSrc) {
    errors.push('Missing lecturer portrait imageSrc');
  }

  // 4. Overview must NOT show Abdirizak's photo and must show topic images
  const overviewJson = JSON.stringify(content.overview);
  if (overviewJson.includes('Abdirisak_mohamed_salad')) {
    errors.push('Overview must not contain Abdirizak photo');
  }
  if (content.overview.cards.some((c) => !c.imageSrc)) {
    errors.push('Each Overview card must include a topic image');
  }

  // 5. Slides sequential order for 20-minute presentation
  if (content.slides.length !== 12) {
    errors.push(`Expected 12 presentation slides, got ${content.slides.length}`);
  }
  const expectedPresenterSeq = [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4];
  content.slides.forEach((slide, idx) => {
    if (slide.slideNumber !== idx + 1) {
      errors.push(`Slide at index ${idx} has wrong slideNumber ${slide.slideNumber}`);
    }
    if (slide.presenterOrder !== expectedPresenterSeq[idx]) {
      errors.push(
        `Slide ${slide.slideNumber} has presenterOrder ${slide.presenterOrder}, expected ${expectedPresenterSeq[idx]}`,
      );
    }
  });

  // 6. Five Gates Model exact titles and original-proposal disclaimer
  const gateTitles = content.model.gates.map((g) => g.title);
  if (
    gateTitles.length !== EXPECTED_GATE_TITLES.length ||
    !EXPECTED_GATE_TITLES.every((expected, idx) => gateTitles[idx] === expected)
  ) {
    errors.push(
      `Five Gates must be [${EXPECTED_GATE_TITLES.join(', ')}], got [${gateTitles.join(', ')}]`,
    );
  }
  if (!content.model.calloutText.toLowerCase().includes('original group proposal')) {
    errors.push('Five Gates callout must state it is an original group proposal');
  }

  // 7. Downloads check (PDF report, PPTX presentation, and Developer ZIP)
  if (content.downloads.items.length !== 3) {
    errors.push(`Expected 3 downloadable items, got ${content.downloads.items.length}`);
  }

  // 8. Clickable references check (all 26 must have valid https:// URLs)
  if (content.references.items.length !== 26) {
    errors.push(
      `Expected 26 academic references, got ${content.references.items.length}`,
    );
  }
  for (const ref of content.references.items) {
    if (!ref.url.startsWith('https://')) {
      errors.push(`Reference missing https:// URL: ${ref.citation.slice(0, 50)}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
