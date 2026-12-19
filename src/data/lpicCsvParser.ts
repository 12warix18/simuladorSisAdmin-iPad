import type {
  CustomPracticeSet,
  PracticeExamLevel,
  PracticeQuestion,
  PracticeSectionMeta,
} from '../types';

const EXPECTED_HEADERS = [
  'Examen',
  'Seccion',
  'Numero',
  'Pregunta',
  'Opcion_A',
  'Opcion_B',
  'Opcion_C',
  'Opcion_D',
  'Opcion_E',
  'Respuesta_Correcta',
];

const LETTER_TO_INDEX: Record<string, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
  E: 4,
};

const INDEX_TO_LETTER = ['A', 'B', 'C', 'D', 'E'] as const;

/**
 * Parses RFC-4180 CSV text handling optional BOM, CRLF/LF newlines,
 * quoted fields with commas/newlines, and escaped double quotes ("").
 */
export function parseCsvRows(csvText: string): string[][] {
  const clean = csvText.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (clean[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

/**
 * Generates a deterministic ASCII slug for an LPIC practice section.
 */
export function slugifySection(exam: PracticeExamLevel, section: string): string {
  const ascii = section
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${exam.toLowerCase()}-${ascii}`;
}

/**
 * Parses the LPIC-1 / LPIC-2 CSV bank into typed PracticeQuestion entries.
 */
export function parseLpicPracticeCsv(csvText: string): PracticeQuestion[] {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) {
    throw new Error('CSV must contain a header row and at least one question row.');
  }

  const header = rows[0].map((h) => h.trim());
  if (
    header.length !== EXPECTED_HEADERS.length ||
    EXPECTED_HEADERS.some((expected, i) => header[i] !== expected)
  ) {
    throw new Error(`Unexpected CSV header: ${header.join(', ')}`);
  }

  const seenIds = new Set<string>();
  const questions: PracticeQuestion[] = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (row.length !== EXPECTED_HEADERS.length) {
      throw new Error(`Row ${i + 1} has ${row.length} columns; expected ${EXPECTED_HEADERS.length}.`);
    }

    const [rawExam, rawSection, rawNumber, rawPrompt, optA, optB, optC, optD, optE, rawAnswer] =
      row;

    const exam = rawExam.trim() as PracticeExamLevel;
    if (exam !== 'LPIC-1' && exam !== 'LPIC-2' && exam !== 'LPIC-3') {
      throw new Error(`Invalid Examen "${exam}" at row ${i + 1}.`);
    }

    const section = rawSection.trim();
    if (!section) {
      throw new Error(`Empty Seccion at row ${i + 1}.`);
    }

    const number = Number.parseInt(rawNumber.trim(), 10);
    if (!Number.isFinite(number) || number <= 0) {
      throw new Error(`Invalid Numero "${rawNumber}" at row ${i + 1}.`);
    }

    const prompt = rawPrompt.trim();
    if (!prompt) {
      throw new Error(`Empty Pregunta at row ${i + 1}.`);
    }

    const rawOptions = [optA, optB, optC, optD, optE].map((o) => o.trim());
    const options: string[] = [];
    let foundEmpty = false;
    for (const opt of rawOptions) {
      if (!opt) {
        foundEmpty = true;
      } else {
        if (foundEmpty) {
          throw new Error(`Non-empty option after empty option at row ${i + 1}.`);
        }
        options.push(opt);
      }
    }

    if (options.length < 2) {
      throw new Error(`Question at row ${i + 1} has fewer than 2 options.`);
    }

    const rawLetters = rawAnswer
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);

    if (rawLetters.length === 0) {
      throw new Error(`Empty Respuesta_Correcta at row ${i + 1}.`);
    }

    const indexSet = new Set<number>();
    for (const letter of rawLetters) {
      const idx = LETTER_TO_INDEX[letter];
      if (idx === undefined || idx >= options.length) {
        throw new Error(`Invalid answer letter "${letter}" at row ${i + 1}.`);
      }
      indexSet.add(idx);
    }

    const sortedIndices = Array.from(indexSet).sort((a, b) => a - b);
    const correctAnswers = sortedIndices.map((idx) => String(idx));
    const correctLetters = sortedIndices.map((idx) => INDEX_TO_LETTER[idx]);

    const sectionId = slugifySection(exam, section);
    const id = `${sectionId}-q${String(number).padStart(2, '0')}`;
    if (seenIds.has(id)) {
      throw new Error(`Duplicate question id "${id}" at row ${i + 1}.`);
    }
    seenIds.add(id);

    questions.push({
      id,
      exam,
      sectionId,
      section,
      number,
      type: correctAnswers.length > 1 ? 'multi' : 'single',
      prompt,
      options,
      correctAnswers,
      correctLetters,
    });
  }

  return questions;
}

const MD102_EXPECTED_HEADERS = [
  'Examen',
  'Capitulo',
  'Escenario',
  'Contexto_Escenario',
  'Numero',
  'Pregunta',
  'Respuesta',
];

function slugifyAscii(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Parses the MD-102 scenario-based Q&A CSV bank into typed PracticeQuestion entries.
 */
export function parseMd102PracticeCsv(csvText: string): PracticeQuestion[] {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) {
    throw new Error('MD-102 CSV must contain a header row and at least one question row.');
  }

  const header = rows[0].map((h) => h.trim());
  if (
    header.length !== MD102_EXPECTED_HEADERS.length ||
    MD102_EXPECTED_HEADERS.some((expected, i) => header[i] !== expected)
  ) {
    throw new Error(`Unexpected MD-102 CSV header: ${header.join(', ')}`);
  }

  const seenIds = new Set<string>();
  const questions: PracticeQuestion[] = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (row.length !== MD102_EXPECTED_HEADERS.length) {
      throw new Error(
        `MD-102 row ${i + 1} has ${row.length} columns; expected ${MD102_EXPECTED_HEADERS.length}.`
      );
    }

    const [rawExam, rawChapter, rawScenario, rawContext, rawNumber, rawPrompt, rawAnswer] = row;

    const exam = rawExam.trim();
    if (exam !== 'MD-102') {
      throw new Error(`Invalid Examen "${exam}" at MD-102 row ${i + 1}.`);
    }

    const section = rawChapter.trim();
    if (!section) {
      throw new Error(`Empty Capitulo at MD-102 row ${i + 1}.`);
    }

    const scenarioTitle = rawScenario.trim();
    if (!scenarioTitle) {
      throw new Error(`Empty Escenario at MD-102 row ${i + 1}.`);
    }

    const scenarioContext = rawContext.trim();
    if (!scenarioContext) {
      throw new Error(`Empty Contexto_Escenario at MD-102 row ${i + 1}.`);
    }

    const number = Number.parseInt(rawNumber.trim(), 10);
    if (!Number.isFinite(number) || number <= 0) {
      throw new Error(`Invalid Numero "${rawNumber}" at MD-102 row ${i + 1}.`);
    }

    const prompt = rawPrompt.trim();
    if (!prompt) {
      throw new Error(`Empty Pregunta at MD-102 row ${i + 1}.`);
    }

    const modelAnswer = rawAnswer.trim();
    if (!modelAnswer) {
      throw new Error(`Empty Respuesta at MD-102 row ${i + 1}.`);
    }

    const sectionId = slugifySection('MD-102', section);
    const scenarioSlug = slugifyAscii(scenarioTitle);
    const id = `${sectionId}-${scenarioSlug}-q${String(number).padStart(2, '0')}`;
    if (seenIds.has(id)) {
      throw new Error(`Duplicate MD-102 question id "${id}" at row ${i + 1}.`);
    }
    seenIds.add(id);

    questions.push({
      id,
      exam: 'MD-102',
      sectionId,
      section,
      number,
      type: 'open',
      prompt,
      options: [],
      correctAnswers: ['self-correct'],
      correctLetters: [],
      scenarioTitle,
      scenarioContext,
      modelAnswer,
    });
  }

  return questions;
}

/**
 * Extracts ordered section metadata from parsed practice questions.
 */
export function buildPracticeSections(questions: PracticeQuestion[]): PracticeSectionMeta[] {
  const map = new Map<string, { meta: PracticeSectionMeta; scenarios: Set<string> }>();
  for (const q of questions) {
    let entry = map.get(q.sectionId);
    if (!entry) {
      entry = {
        meta: {
          id: q.sectionId,
          exam: q.exam,
          title: q.section,
          questionCount: 0,
        },
        scenarios: new Set<string>(),
      };
      map.set(q.sectionId, entry);
    }
    entry.meta.questionCount += 1;
    if (q.scenarioTitle) {
      entry.scenarios.add(q.scenarioTitle);
    }
  }

  return Array.from(map.values()).map(({ meta, scenarios }) =>
    scenarios.size > 0 ? { ...meta, scenarioCount: scenarios.size } : meta
  );
}

const CERT_EXPECTED_HEADERS = [
  'Certificacion',
  'Dominio',
  'Numero',
  'Pregunta',
  'Opcion_A',
  'Opcion_B',
  'Opcion_C',
  'Opcion_D',
  'Respuesta_Correcta',
  'Explicacion',
];

const LPIC3_FULL_HEADERS = [
  'Certificacion',
  'Modulo',
  'Tipo',
  'Dominio',
  'Numero',
  'Pregunta_o_Enunciado',
  'Opcion_A',
  'Opcion_B',
  'Opcion_C',
  'Opcion_D',
  'Respuesta_Correcta_o_Solucion',
  'Explicacion_o_Comandos',
];

function parseMcOptionsAndAnswers(
  rawOptionCells: string[],
  rawAnswer: string,
  rowIndex: number
): {
  options: string[];
  correctAnswers: string[];
  correctLetters: string[];
  type: 'single' | 'multi';
} {
  const rawOptions = rawOptionCells.map((o) => o.trim());
  const options: string[] = [];
  let foundEmpty = false;
  for (const opt of rawOptions) {
    if (!opt) foundEmpty = true;
    else {
      if (foundEmpty) throw new Error(`Fila ${rowIndex}: opción no vacía tras una vacía.`);
      options.push(opt);
    }
  }
  if (options.length < 2) {
    throw new Error(`Fila ${rowIndex}: se requieren al menos 2 opciones.`);
  }

  const rawLetters = rawAnswer
    .split(',')
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
  if (rawLetters.length === 0) {
    throw new Error(`Fila ${rowIndex}: respuesta correcta vacía.`);
  }

  const indexSet = new Set<number>();
  for (const letter of rawLetters) {
    const idx = LETTER_TO_INDEX[letter];
    if (idx === undefined || idx >= options.length) {
      throw new Error(`Fila ${rowIndex}: letra de respuesta inválida "${letter}".`);
    }
    indexSet.add(idx);
  }

  const sortedIndices = Array.from(indexSet).sort((a, b) => a - b);
  const correctAnswers = sortedIndices.map((idx) => String(idx));
  const correctLetters = sortedIndices.map((idx) => INDEX_TO_LETTER[idx]);
  return {
    options,
    correctAnswers,
    correctLetters,
    type: correctAnswers.length > 1 ? 'multi' : 'single',
  };
}

/**
 * Parses 10-column certification CSV files (Certificacion,Dominio,Numero,Pregunta,Opcion_A..D,Respuesta_Correcta,Explicacion).
 */
export function parseCertPracticeCsv(csvText: string, exam: PracticeExamLevel): PracticeQuestion[] {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) {
    throw new Error('El CSV de certificación debe contener cabecera y filas.');
  }
  const header = rows[0].map((h) => h.trim());
  if (
    header.length !== CERT_EXPECTED_HEADERS.length ||
    CERT_EXPECTED_HEADERS.some((expected, i) => header[i] !== expected)
  ) {
    throw new Error(`Cabecera CSV inesperada para ${exam}: ${header.join(', ')}`);
  }

  const seenIds = new Set<string>();
  const questions: PracticeQuestion[] = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (row.length !== CERT_EXPECTED_HEADERS.length) {
      throw new Error(`Fila ${i + 1}: ${row.length} columnas; se esperaban ${CERT_EXPECTED_HEADERS.length}.`);
    }
    const [, rawDomain, rawNumber, rawPrompt, optA, optB, optC, optD, rawAnswer, rawExplanation] = row;
    const domain = rawDomain.trim();
    const number = Number.parseInt(rawNumber.trim(), 10);
    const prompt = rawPrompt.trim();
    const explanation = rawExplanation.trim();
    if (!domain || !Number.isFinite(number) || number <= 0 || !prompt) {
      throw new Error(`Datos inválidos en fila ${i + 1} de ${exam}.`);
    }

    const { options, correctAnswers, correctLetters, type } = parseMcOptionsAndAnswers(
      [optA, optB, optC, optD],
      rawAnswer,
      i + 1
    );

    const sectionId = slugifySection(exam, domain);
    const id = `${sectionId}-q${String(number).padStart(3, '0')}`;
    if (seenIds.has(id)) throw new Error(`ID duplicado "${id}" en fila ${i + 1}.`);
    seenIds.add(id);

    questions.push({
      id,
      exam,
      sectionId,
      section: domain,
      domain,
      number,
      type,
      prompt,
      options,
      correctAnswers,
      correctLetters,
      explanation,
    });
  }

  return questions;
}

/**
 * Parses the 12-column LPIC-3 mixed Test + Prácticas CSV bank.
 */
export function parseLpic3FullCsv(csvText: string): PracticeQuestion[] {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) {
    throw new Error('El CSV de LPIC-3 debe contener cabecera y filas.');
  }
  const header = rows[0].map((h) => h.trim());
  if (
    header.length !== LPIC3_FULL_HEADERS.length ||
    LPIC3_FULL_HEADERS.some((expected, i) => header[i] !== expected)
  ) {
    throw new Error(`Cabecera LPIC-3 inesperada: ${header.join(', ')}`);
  }

  const seenIds = new Set<string>();
  const questions: PracticeQuestion[] = [];

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (row.length !== LPIC3_FULL_HEADERS.length) {
      throw new Error(`Fila ${i + 1}: ${row.length} columnas; se esperaban ${LPIC3_FULL_HEADERS.length}.`);
    }
    const [
      rawCert,
      rawModule,
      rawType,
      rawDomain,
      rawNumber,
      rawPrompt,
      optA,
      optB,
      optC,
      optD,
      rawAnswer,
      rawExplanation,
    ] = row;

    if (rawCert.trim() !== 'LPIC-3') {
      throw new Error(`Certificacion inesperada "${rawCert}" en fila ${i + 1}.`);
    }
    const mod = rawModule.trim();
    const kind = rawType.trim();
    const domain = rawDomain.trim();
    const number = Number.parseInt(rawNumber.trim(), 10);
    const prompt = rawPrompt.trim();
    const explanation = rawExplanation.trim();

    if (!mod || !domain || !Number.isFinite(number) || number <= 0 || !prompt) {
      throw new Error(`Datos inválidos en fila ${i + 1} de LPIC-3.`);
    }

    if (kind === 'Test') {
      const section = `${mod} · Test`;
      const sectionId = slugifySection('LPIC-3', section);
      const id = `${sectionId}-q${String(number).padStart(3, '0')}`;
      if (seenIds.has(id)) throw new Error(`ID duplicado "${id}" en fila ${i + 1}.`);
      seenIds.add(id);

      const { options, correctAnswers, correctLetters, type } = parseMcOptionsAndAnswers(
        [optA, optB, optC, optD],
        rawAnswer,
        i + 1
      );

      questions.push({
        id,
        exam: 'LPIC-3',
        sectionId,
        section,
        domain,
        number,
        type,
        prompt,
        options,
        correctAnswers,
        correctLetters,
        explanation,
      });
    } else if (kind === 'Practica') {
      const section = `${mod} · Prácticas Guiadas`;
      const sectionId = slugifySection('LPIC-3', section);
      const id = `${sectionId}-p${String(number).padStart(3, '0')}`;
      if (seenIds.has(id)) throw new Error(`ID duplicado "${id}" en fila ${i + 1}.`);
      seenIds.add(id);

      questions.push({
        id,
        exam: 'LPIC-3',
        sectionId,
        section,
        domain,
        number,
        type: 'open',
        prompt,
        options: [],
        correctAnswers: ['self-correct'],
        correctLetters: [],
        scenarioTitle: `Práctica · ${domain}`,
        scenarioContext: `${mod} — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.`,
        modelAnswer: rawAnswer.trim(),
        explanation,
      });
    } else {
      throw new Error(`Tipo desconocido "${kind}" en fila ${i + 1} de LPIC-3.`);
    }
  }

  return questions;
}

/**
 * Parses an arbitrary user-uploaded CSV file (LPIC 10-col, MD-102 7-col, Cert 10-col, or LPIC-3 12-col)
 * into a namespaced CustomPracticeSet ready for BrowserStore persistence.
 */
export function parseCustomPracticeCsv(csvText: string, fileName: string): CustomPracticeSet {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) {
    throw new Error('El CSV debe incluir fila de cabecera y al menos una pregunta.');
  }

  const header = rows[0].map((h) => h.trim());
  const isLpicMc =
    header.length === EXPECTED_HEADERS.length &&
    EXPECTED_HEADERS.every((expected, i) => header[i] === expected);
  const isMdOpen =
    header.length === MD102_EXPECTED_HEADERS.length &&
    MD102_EXPECTED_HEADERS.every((expected, i) => header[i] === expected);
  const isCertMc =
    header.length === CERT_EXPECTED_HEADERS.length &&
    CERT_EXPECTED_HEADERS.every((expected, i) => header[i] === expected);
  const isMixed12 =
    header.length === LPIC3_FULL_HEADERS.length &&
    LPIC3_FULL_HEADERS.every((expected, i) => header[i] === expected);

  if (!isLpicMc && !isMdOpen && !isCertMc && !isMixed12) {
    throw new Error(
      'Cabecera CSV no reconocida. Formatos soportados: LPIC (10 cols), Certificación+Explicación (10 cols), LPIC-3 Mixto (12 cols) o Escenarios MD-102 (7 cols).'
    );
  }

  const baseName = fileName.replace(/\.csv$/i, '').trim() || 'Práctica importada';
  const idSlug = slugifyAscii(baseName) || 'csv';
  const setId = `custom-${idSlug}-${Math.random().toString(36).slice(2, 7)}`;
  const seenIds = new Set<string>();
  const questions: PracticeQuestion[] = [];

  if (isLpicMc) {
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (row.length !== EXPECTED_HEADERS.length) {
        throw new Error(`Fila ${i + 1}: tiene ${row.length} columnas; se esperaban ${EXPECTED_HEADERS.length}.`);
      }
      const [rawExam, rawSection, rawNumber, rawPrompt, optA, optB, optC, optD, optE, rawAnswer] = row;
      const examLabel = rawExam.trim() || baseName;
      const secTitle = rawSection.trim();
      if (!secTitle) throw new Error(`Fila ${i + 1}: Seccion vacía.`);
      const number = Number.parseInt(rawNumber.trim(), 10);
      if (!Number.isFinite(number) || number <= 0) throw new Error(`Fila ${i + 1}: Numero inválido (${rawNumber}).`);
      const prompt = rawPrompt.trim();
      if (!prompt) throw new Error(`Fila ${i + 1}: Pregunta vacía.`);

      const { options, correctAnswers, correctLetters, type } = parseMcOptionsAndAnswers(
        [optA, optB, optC, optD, optE],
        rawAnswer,
        i + 1
      );

      const fullTitle = `${examLabel} · ${secTitle}`;
      const sectionId = `${setId}-${slugifyAscii(fullTitle) || 'sec'}`;
      const qId = `${sectionId}-q${String(number).padStart(2, '0')}`;
      if (seenIds.has(qId)) throw new Error(`Fila ${i + 1}: pregunta duplicada (${qId}).`);
      seenIds.add(qId);

      questions.push({
        id: qId,
        exam: 'Custom',
        sectionId,
        section: fullTitle,
        number,
        type,
        prompt,
        options,
        correctAnswers,
        correctLetters,
      });
    }
  } else if (isCertMc) {
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (row.length !== CERT_EXPECTED_HEADERS.length) {
        throw new Error(`Fila ${i + 1}: tiene ${row.length} columnas; se esperaban ${CERT_EXPECTED_HEADERS.length}.`);
      }
      const [rawCert, rawDomain, rawNumber, rawPrompt, optA, optB, optC, optD, rawAnswer, rawExplanation] = row;
      const certLabel = rawCert.trim() || baseName;
      const domain = rawDomain.trim();
      const number = Number.parseInt(rawNumber.trim(), 10);
      const prompt = rawPrompt.trim();
      if (!domain || !Number.isFinite(number) || number <= 0 || !prompt) {
        throw new Error(`Fila ${i + 1}: faltan campos obligatorios.`);
      }
      const { options, correctAnswers, correctLetters, type } = parseMcOptionsAndAnswers(
        [optA, optB, optC, optD],
        rawAnswer,
        i + 1
      );
      const fullTitle = `${certLabel} · ${domain}`;
      const sectionId = `${setId}-${slugifyAscii(fullTitle) || 'sec'}`;
      const qId = `${sectionId}-q${String(number).padStart(3, '0')}`;
      if (seenIds.has(qId)) throw new Error(`Fila ${i + 1}: pregunta duplicada (${qId}).`);
      seenIds.add(qId);
      questions.push({
        id: qId,
        exam: 'Custom',
        sectionId,
        section: fullTitle,
        domain,
        number,
        type,
        prompt,
        options,
        correctAnswers,
        correctLetters,
        explanation: rawExplanation.trim(),
      });
    }
  } else if (isMixed12) {
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (row.length !== LPIC3_FULL_HEADERS.length) {
        throw new Error(`Fila ${i + 1}: tiene ${row.length} columnas; se esperaban ${LPIC3_FULL_HEADERS.length}.`);
      }
      const [rawCert, rawMod, rawType, rawDomain, rawNumber, rawPrompt, optA, optB, optC, optD, rawAnswer, rawExp] = row;
      const certLabel = rawCert.trim() || baseName;
      const mod = rawMod.trim();
      const kind = rawType.trim();
      const domain = rawDomain.trim();
      const number = Number.parseInt(rawNumber.trim(), 10);
      const prompt = rawPrompt.trim();
      if (!mod || !domain || !Number.isFinite(number) || number <= 0 || !prompt) {
        throw new Error(`Fila ${i + 1}: faltan campos obligatorios.`);
      }
      const fullTitle = `${certLabel} · ${mod} (${kind})`;
      const sectionId = `${setId}-${slugifyAscii(fullTitle) || 'sec'}`;
      const qId = `${sectionId}-q${String(number).padStart(3, '0')}`;
      if (seenIds.has(qId)) throw new Error(`Fila ${i + 1}: pregunta duplicada (${qId}).`);
      seenIds.add(qId);

      if (kind === 'Practica') {
        questions.push({
          id: qId,
          exam: 'Custom',
          sectionId,
          section: fullTitle,
          domain,
          number,
          type: 'open',
          prompt,
          options: [],
          correctAnswers: ['self-correct'],
          correctLetters: [],
          scenarioTitle: `Práctica · ${domain}`,
          scenarioContext: mod,
          modelAnswer: rawAnswer.trim(),
          explanation: rawExp.trim(),
        });
      } else {
        const { options, correctAnswers, correctLetters, type } = parseMcOptionsAndAnswers(
          [optA, optB, optC, optD],
          rawAnswer,
          i + 1
        );
        questions.push({
          id: qId,
          exam: 'Custom',
          sectionId,
          section: fullTitle,
          domain,
          number,
          type,
          prompt,
          options,
          correctAnswers,
          correctLetters,
          explanation: rawExp.trim(),
        });
      }
    }
  } else {
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (row.length !== MD102_EXPECTED_HEADERS.length) {
        throw new Error(`Fila ${i + 1}: tiene ${row.length} columnas; se esperaban ${MD102_EXPECTED_HEADERS.length}.`);
      }
      const [rawExam, rawChapter, rawScenario, rawContext, rawNumber, rawPrompt, rawAnswer] = row;
      const examLabel = rawExam.trim() || baseName;
      const chapter = rawChapter.trim();
      const scenarioTitle = rawScenario.trim();
      const scenarioContext = rawContext.trim();
      const number = Number.parseInt(rawNumber.trim(), 10);
      const prompt = rawPrompt.trim();
      const modelAnswer = rawAnswer.trim();

      if (!chapter || !scenarioTitle || !scenarioContext || !Number.isFinite(number) || number <= 0 || !prompt || !modelAnswer) {
        throw new Error(`Fila ${i + 1}: faltan campos obligatorios o Numero inválido.`);
      }

      const fullTitle = `${examLabel} · ${chapter}`;
      const sectionId = `${setId}-${slugifyAscii(fullTitle) || 'sec'}`;
      const qId = `${sectionId}-${slugifyAscii(scenarioTitle) || 'esc'}-q${String(number).padStart(2, '0')}`;
      if (seenIds.has(qId)) throw new Error(`Fila ${i + 1}: pregunta duplicada (${qId}).`);
      seenIds.add(qId);

      questions.push({
        id: qId,
        exam: 'Custom',
        sectionId,
        section: fullTitle,
        number,
        type: 'open',
        prompt,
        options: [],
        correctAnswers: ['self-correct'],
        correctLetters: [],
        scenarioTitle,
        scenarioContext,
        modelAnswer,
      });
    }
  }

  return {
    id: setId,
    name: baseName,
    importedAt: new Date().toISOString(),
    format: isMdOpen ? 'md102-open' : 'lpic-mc',
    sections: buildPracticeSections(questions),
    questions,
  };
}
