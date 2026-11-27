export type StageKey = 'F0_F1' | 'F2' | 'F3_F4';

export type FlowchartBoxId =
  | 'pos_1'
  | 'pos_2'
  | 'pos_3'
  | 'pos_4'
  | 'neg_1'
  | 'neg_2'
  | 'neg_3';

// --- Clinical Content Configuration (แก้ไขข้อความที่นี่ได้เลย) ---
export const CLINICAL_CONTENT = {
  STAGES: {
    F0_F1: {
      title: "F0 - F1 (Non or Mild Fibrosis)",
      recommendations: [
        "ติดตามผลเลือด (LFT, Platelet) ทุก 6-12 เดือน",
        "ประเมินความเสี่ยงและระดับ HBV DNA เป็นระยะ"
      ],
      patientWording: "ยินดีด้วยครับ ผลตรวจอยู่ในเกณฑ์ดี พังผืดในตับยังมีน้อยมากครับ หมอแนะนำให้ดูแลสุขภาพทั่วไป หลีกเลี่ยงปัจจัยเสี่ยง และกลับมาตรวจติดตามผลเลือดตามนัดเพื่อเฝ้าระวังอย่างต่อเนื่องครับ"
    },
    F2: {
      title: "F2 (Significant Fibrosis)",
      recommendations: [
        "พิจารณาตรวจ Fibroscan เพิ่มเติมเพื่อยืนยันระยะพังผืด",
        "ติดตามอาการและผลเลือดอย่างใกล้ชิดทุก 3-6 เดือน",
        "ประเมินข้อบ่งชี้ในการรักษาด้วยยาต้านไวรัสตามระดับ HBV DNA และ ALT"
      ],
      patientWording: "ผลเลือดชี้ว่าตับเริ่มมีพังผืดสะสมในระดับที่ต้องเฝ้าระวังครับ แม้จะยังไม่ถึงขั้นตับแข็ง แต่เราจำเป็นต้องติดตามอาการอย่างใกล้ชิดและอาจต้องตรวจเพิ่มเติมบางอย่าง เพื่อวางแผนป้องกันไม่ให้โรคลุกลามไปมากกว่านี้ครับ"
    },
    F3_F4: {
      title: "F3 - F4 (Advanced Fibrosis / Cirrhosis)",
      recommendations: [
        "พิจารณาเริ่มยาต้านไวรัสทันที (หากเข้าเกณฑ์อื่นๆ ร่วมด้วย)",
        "แนะนำตรวจคัดกรองมะเร็งตับ (HCC Screening) ด้วย Ultrasound และ AFP ทุก 6 เดือน",
        "ประเมินภาวะแทรกซ้อนของตับแข็ง เช่น Varices หรือ Ascites"
      ],
      patientWording: "จากการตรวจเลือดพบว่าตับเริ่มมีความแข็งหรือมีพังผืดสะสมค่อนข้างมากครับ หมอแนะนำให้เราเริ่มกระบวนการรักษาด้วยยาและตรวจติดตามมะเร็งตับอย่างสม่ำเสมอทุก 6 เดือน เพื่อป้องกันภาวะแทรกซ้อนและดูแลตับให้ทำงานได้ดีที่สุดครับ"
    }
  },
  FLOWCHART: {
    POS_1: { title: "ALT ≤ ULN | DNA > 20,000", content: "• ยังไม่รักษา\n• ติดตาม ALT ทุก 3-6 เดือน และ HBeAg ทุก 6-12 เดือน" },
    POS_2: { title: "ALT > ULN แต่ < 2xULN | DNA > 20,000", content: "• Exclude สาเหตุอื่น\n• รักษาหากมี significant fibrosis หรือ persistent ALT elevation (โดยเฉพาะอายุ > 40 ปี)" },
    POS_3: { title: "ALT ≥ 2xULN | DNA > 20,000", content: "• รักษา" },
    POS_4: { title: "ALT ≥ 2xULN | DNA 2,000-20,000", content: "• ติดตามทุก 1-3 เดือน\n• เริ่มรักษาหาก ALT persists > 6 เดือน" },
    NEG_1: { title: "ALT ≤ ULN | DNA < 2,000", content: "• ยังไม่รักษา\n• ติดตาม ALT +/- DNA ทุก 3-6 เดือน และ HBsAg ทุก 1 ปี" },
    NEG_2: { title: "ALT ≤ 2xULN | DNA ≥ 2,000", content: "• ติดตาม ALT และ DNA ทุก 3 เดือน\n• รักษาหากมี significant fibrosis หรือ persistent ALT elevation (โดยเฉพาะอายุ > 40 ปี)" },
    NEG_3: { title: "ALT ≥ 2xULN | DNA ≥ 2,000", content: "• รักษา" }
  }
} as const;

const FLOWCHART_BOX_MAP: Record<FlowchartBoxId, { title: string; content: string }> = {
  pos_1: CLINICAL_CONTENT.FLOWCHART.POS_1,
  pos_2: CLINICAL_CONTENT.FLOWCHART.POS_2,
  pos_3: CLINICAL_CONTENT.FLOWCHART.POS_3,
  pos_4: CLINICAL_CONTENT.FLOWCHART.POS_4,
  neg_1: CLINICAL_CONTENT.FLOWCHART.NEG_1,
  neg_2: CLINICAL_CONTENT.FLOWCHART.NEG_2,
  neg_3: CLINICAL_CONTENT.FLOWCHART.NEG_3,
};

// --- Clinical Types ---
export interface PatientData {
  age: number;
  ast: number;
  astUln: number;
  alt: number;
  altUln: number;
  platelet: number;
  hbeag?: string;
  hbvDna?: string;
}

export interface PatientFormInput {
  age: string;
  ast: string;
  astUln: string;
  alt: string;
  altUln: string;
  platelet: string;
  hbeag: string;
  hbvDna: string;
}

export interface ParsedHbvDna {
  status: 'empty' | 'valid' | 'invalid';
  value: number | null;
  display: string;
}

export interface FlowchartNotice {
  type: 'info' | 'warning';
  title: string;
  message: string;
}

export interface EvaluationResult {
  apri: number;
  fib4: number;
  apriInterpretation: string;
  fib4Interpretation: string;
  stageKey: StageKey;
  staging: string;
  recommendations: string[];
  patientWording: string;
  hbeag?: string;
  hbvDna?: string;
  hbvDnaDisplay: string;
  age: number;
  ast: number;
  astUln: number;
  alt: number;
  altUln: number;
  platelet: number;
  activeBoxId: FlowchartBoxId | null;
  activeBoxTitle: string | null;
  flowchartNotice: FlowchartNotice | null;
}

const UNDETECTABLE_TERMS = new Set([
  'undetectable',
  'undetected',
  'not detected',
  'target not detected',
  'tnd',
  'negative',
  'neg',
  'below limit',
  'below detection limit',
  'bdl',
  '< lloq',
  '<lloq',
  'ไม่พบ',
  'ตรวจไม่พบ',
]);

function parseNumericToken(rawToken: string): number | null {
  const token = rawToken.trim().replace(/,/g, '');
  if (!token) return null;

  // Support "1.5 x 10^5", "1.5×10^5", "1.5*10^5"
  const multPowMatch = token.match(
    /^(\d+(?:\.\d+)?)\s*(?:x|×|\*)\s*10\^([+-]?\d+)$/i
  );
  if (multPowMatch) {
    const base = Number(multPowMatch[1]);
    const exp = Number(multPowMatch[2]);
    const result = base * Math.pow(10, exp);
    return Number.isFinite(result) ? result : null;
  }

  // Support "10^5"
  const powOnlyMatch = token.match(/^10\^([+-]?\d+)$/);
  if (powOnlyMatch) {
    const exp = Number(powOnlyMatch[1]);
    const result = Math.pow(10, exp);
    return Number.isFinite(result) ? result : null;
  }

  // Support standard numbers & scientific notation (e.g. "2000", "1.5e5", "2.5E+4")
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(token)) {
    return null;
  }

  const parsed = Number(token);
  return Number.isFinite(parsed) ? parsed : null;
}

export function parseHbvDna(raw?: string): ParsedHbvDna {
  const trimmed = raw?.trim() ?? '';
  if (!trimmed) {
    return {
      status: 'empty',
      value: null,
      display: 'ไม่ระบุ',
    };
  }

  // Normalize whitespace and strip optional trailing IU/mL unit for parsing
  const collapsed = trimmed.replace(/\s+/g, ' ');
  const withoutUnit = collapsed.replace(/\s*iu\s*\/\s*ml$/i, '').trim();
  const normalizedLower = withoutUnit.toLowerCase();

  if (UNDETECTABLE_TERMS.has(normalizedLower)) {
    return {
      status: 'valid',
      value: 0,
      display: trimmed,
    };
  }

  const hasUnit = /iu\s*\/\s*ml/i.test(trimmed);
  const comparatorMatch = withoutUnit.match(/^(<=|>=|≤|≥|<|>)\s*(.+)$/);
  const operator = comparatorMatch ? comparatorMatch[1] : null;
  const numericPart = comparatorMatch ? comparatorMatch[2] : withoutUnit;

  const num = parseNumericToken(numericPart);
  if (num === null || num < 0) {
    return {
      status: 'invalid',
      value: null,
      display: trimmed,
    };
  }

  let effectiveValue = num;
  if (operator === '<') {
    if (num === 0) {
      return {
        status: 'invalid',
        value: null,
        display: trimmed,
      };
    }
    effectiveValue = Math.max(0, num - 0.001);
  } else if (operator === '>') {
    effectiveValue = num + 0.001;
  }

  return {
    status: 'valid',
    value: effectiveValue,
    display: hasUnit ? trimmed : `${trimmed} IU/mL`,
  };
}

function parseStrictPositiveNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(trimmed)) {
    return null;
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) {
    return null;
  }
  return num;
}

export function validatePatientInput(input: PatientFormInput): {
  data?: PatientData;
  error?: string;
} {
  const age = parseStrictPositiveNumber(input.age);
  if (age === null || age > 120) {
    return {
      error: 'กรุณากรอกอายุให้ถูกต้อง (ต้องมากกว่า 0 และไม่เกิน 120 ปี)',
    };
  }

  const checks: Array<{ key: keyof PatientFormInput; label: string }> = [
    { key: 'astUln', label: 'AST ULN' },
    { key: 'altUln', label: 'ALT ULN' },
    { key: 'ast', label: 'AST' },
    { key: 'alt', label: 'ALT' },
    { key: 'platelet', label: 'Platelet' },
  ];

  const invalidLabels: string[] = [];
  const parsedValues: Record<string, number> = {};

  for (const { key, label } of checks) {
    const val = parseStrictPositiveNumber(input[key]);
    if (val === null) {
      invalidLabels.push(label);
    } else {
      parsedValues[key] = val;
    }
  }

  if (invalidLabels.length > 0) {
    return {
      error: `ค่า ${invalidLabels.join(', ')} ต้องเป็นตัวเลขที่มากกว่า 0 เพื่อป้องกันการคำนวณผิดพลาดหรือหารด้วยศูนย์`,
    };
  }

  return {
    data: {
      age,
      astUln: parsedValues.astUln,
      altUln: parsedValues.altUln,
      ast: parsedValues.ast,
      alt: parsedValues.alt,
      platelet: parsedValues.platelet,
      hbeag: input.hbeag.trim(),
      hbvDna: input.hbvDna.trim(),
    },
  };
}

// --- Calculation Logic (Medical formulas & cut-offs locked per clinical spec) ---
export function calculateLiverFibrosis(data: PatientData): EvaluationResult {
  const { age, ast, astUln, alt, altUln, platelet, hbeag, hbvDna } = data;

  if (
    !Number.isFinite(age) || age <= 0 ||
    !Number.isFinite(ast) || ast <= 0 ||
    !Number.isFinite(astUln) || astUln <= 0 ||
    !Number.isFinite(alt) || alt <= 0 ||
    !Number.isFinite(altUln) || altUln <= 0 ||
    !Number.isFinite(platelet) || platelet <= 0
  ) {
    throw new Error('Invalid clinical input: all numeric lab values must be finite and greater than 0.');
  }

  const apri = ((ast / astUln) / platelet) * 100;
  let apriInterpretation = "";
  if (apri > 2) apriInterpretation = "ภาวะตับแข็ง (Cirrhosis) เทียบเท่าระยะ F4";
  else if (apri >= 0.5) apriInterpretation = "ภาวะพังผืดในตับที่มีนัยสำคัญ (Significant Fibrosis) เทียบเท่าระยะ > F2";
  else apriInterpretation = "ไม่มีพังผืดหรือมีเพียงเล็กน้อย (Non or Mild Fibrosis) เทียบเท่าระยะ < F2";

  const fib4 = (age * ast) / (platelet * Math.sqrt(alt));
  let fib4Interpretation = "";
  if (fib4 > 2.67) fib4Interpretation = "ภาวะพังผืดในตับระยะลุกลาม (Advanced Fibrosis) เทียบเท่าระยะ F3";
  else if (fib4 >= 1.3) fib4Interpretation = "ภาวะพังผืดในตับที่มีนัยสำคัญ (Significant Fibrosis) เทียบเท่าระยะ > F2";
  else fib4Interpretation = "ไม่มีพังผืดหรือมีเพียงเล็กน้อย (Non or Mild Fibrosis) เทียบเท่าระยะ < F2";

  // Determine Stage and Content
  let stageKey: StageKey = "F0_F1";
  if (apri > 2 || fib4 > 2.67) stageKey = "F3_F4";
  else if (apri >= 0.5 || fib4 >= 1.3) stageKey = "F2";

  const content = CLINICAL_CONTENT.STAGES[stageKey];

  // Flowchart Logic
  let activeBoxId: FlowchartBoxId | null = null;
  const parsedDna = parseHbvDna(hbvDna);
  const isPos = hbeag === 'Positive';
  const isNeg = hbeag === 'Negative';

  if ((isPos || isNeg) && parsedDna.status === 'valid' && parsedDna.value !== null) {
    const dnaValue = parsedDna.value;
    if (isPos) {
      if (alt <= altUln && dnaValue > 20000) activeBoxId = "pos_1";
      else if (alt > altUln && alt < 2 * altUln && dnaValue > 20000) activeBoxId = "pos_2";
      else if (alt >= 2 * altUln) {
        if (dnaValue > 20000) activeBoxId = "pos_3";
        else if (dnaValue >= 2000 && dnaValue <= 20000) activeBoxId = "pos_4";
      }
    } else if (isNeg) {
      if (alt <= altUln) {
        if (dnaValue < 2000) activeBoxId = "neg_1";
        else if (dnaValue >= 2000) activeBoxId = "neg_2";
      } else if (alt > altUln && alt < 2 * altUln && dnaValue >= 2000) activeBoxId = "neg_2";
      else if (alt >= 2 * altUln) {
        if (dnaValue < 2000) activeBoxId = "neg_2";
        else if (dnaValue >= 2000) activeBoxId = "neg_3";
      }
    }
  }

  const activeBoxTitle = activeBoxId ? FLOWCHART_BOX_MAP[activeBoxId].title : null;

  let flowchartNotice: FlowchartNotice | null = null;
  if (activeBoxId === null) {
    const hasHbeag = isPos || isNeg;
    if (!hasHbeag && parsedDna.status === 'empty') {
      flowchartNotice = {
        type: 'info',
        title: 'ยังไม่ได้ระบุข้อมูลไวรัสสำหรับจับคู่ Flowchart',
        message: 'กรุณาระบุสถานะ HBeAg และค่า HBV DNA หากต้องการให้ระบบไฮไลท์กล่องแนวทางการรักษาในแผนภาพด้านล่าง',
      };
    } else if (!hasHbeag) {
      flowchartNotice = {
        type: 'info',
        title: 'ยังไม่ได้ระบุสถานะ HBeAg',
        message: 'กรุณาเลือก HBeAg Status (Positive หรือ Negative) เพื่อจับคู่แนวทางในแผนภาพการตัดสินใจ',
      };
    } else if (parsedDna.status === 'empty') {
      flowchartNotice = {
        type: 'info',
        title: 'ยังไม่ได้ระบุค่า HBV DNA',
        message: 'ระบบจะไม่ตีความช่องว่างเป็น 0 โดยอัตโนมัติ กรุณากรอกค่า HBV DNA (เช่น 2000, < 20 หรือ Undetectable) เพื่อระบุกล่องในแผนภาพ',
      };
    } else if (parsedDna.status === 'invalid') {
      flowchartNotice = {
        type: 'warning',
        title: 'ไม่สามารถแปลค่า HBV DNA เป็นตัวเลขได้',
        message: `ค่าที่กรอก ("${hbvDna?.trim() || ''}") ไม่ตรงรูปแบบตัวเลข ตัวอย่างที่รองรับ: 2000, < 20, > 170,000,000, 1.5 x 10^5, Undetectable`,
      };
    } else {
      const altRatio = (alt / altUln).toFixed(2);
      flowchartNotice = {
        type: 'warning',
        title: 'เคสนี้ไม่อยู่ในเกณฑ์กล่องหลักของแผนภาพ (Gray Zone / นอกเกณฑ์มาตรฐาน)',
        message: `ข้อมูลปัจจุบัน: HBeAg ${hbeag}, ALT = ${alt} IU/L (${altRatio}x ULN), HBV DNA = ${parsedDna.display} — ไม่เข้าเงื่อนไขกล่องหลักใดในแผนภาพ กรุณาพิจารณาติดตามอาการหรือวางแผนการรักษาตามดุลยพินิจแพทย์`,
      };
    }
  }

  return {
    apri,
    fib4,
    apriInterpretation,
    fib4Interpretation,
    stageKey,
    staging: content.title,
    recommendations: [...content.recommendations],
    patientWording: content.patientWording,
    hbeag,
    hbvDna,
    hbvDnaDisplay: parsedDna.display,
    age,
    ast,
    astUln,
    alt,
    altUln,
    platelet,
    activeBoxId,
    activeBoxTitle,
    flowchartNotice,
  };
}

export function formatOpdSummary(result: EvaluationResult): string {
  const altRatio = (result.alt / result.altUln).toFixed(1);
  const flowchartLine = result.activeBoxTitle
    ? `Treatment Algorithm: ${result.hbeag} | ${result.activeBoxTitle}`
    : `Treatment Algorithm: ${result.flowchartNotice?.title || 'ไม่เข้ากล่องหลักในแผนภาพ'}`;

  const lines = [
    '=== HBV Fibrosis Evaluation ===',
    `อายุ: ${result.age} ปี | HBeAg: ${result.hbeag || 'ไม่ระบุ'} | HBV DNA: ${result.hbvDnaDisplay}`,
    `Lab: AST ${result.ast} (ULN ${result.astUln}), ALT ${result.alt} (${altRatio}x ULN ${result.altUln}), Platelet ${result.platelet} (10^9/L)`,
    `APRI Score: ${result.apri.toFixed(3)} — ${result.apriInterpretation}`,
    `FIB-4 Score: ${result.fib4.toFixed(3)} — ${result.fib4Interpretation}`,
    `สรุประยะพังผืด (Staging): ${result.staging}`,
    flowchartLine,
    'Next Steps:',
    ...result.recommendations.map((rec) => `- ${rec}`),
  ];

  return lines.join('\n');
}
