/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Stethoscope,
  Activity,
  RefreshCw,
  AlertCircle,
  ChevronRight,
  User,
  Info,
  CheckCircle2,
  Calculator,
  ClipboardList,
  MessageSquare,
  ArrowRight,
  Copy,
  Check,
  Pencil,
  Printer,
} from 'lucide-react';
import { cn } from './lib/utils';
import { ClinicalFooter } from './components/ClinicalFooter';
import {
  CLINICAL_CONTENT,
  calculateLiverFibrosis,
  validatePatientInput,
  formatOpdSummary,
  type PatientFormInput,
  type EvaluationResult,
  type StageKey,
  type FlowchartBoxId,
} from './lib/clinical';

const INITIAL_FORM: PatientFormInput = {
  age: '',
  ast: '',
  astUln: '40',
  alt: '',
  altUln: '40',
  platelet: '',
  hbeag: '',
  hbvDna: '',
};

const STAGE_BADGE_STYLES: Record<StageKey, string> = {
  F0_F1: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  F2: 'bg-amber-50 text-amber-800 border-amber-200',
  F3_F4: 'bg-rose-50 text-rose-800 border-rose-200',
};

// --- Flowchart Component ---
const GuidelineFlowchart = ({ activeId }: { activeId: FlowchartBoxId | null }) => {
  const Box = ({
    id,
    title,
    content,
    color = 'blue',
  }: {
    id: FlowchartBoxId;
    title: string;
    content: string;
    color?: 'blue' | 'green' | 'yellow';
  }) => {
    const isActive = activeId === id;
    return (
      <div
        className={cn(
          'p-3 rounded-lg border-2 transition-all text-[11px] leading-tight h-full flex flex-col',
          isActive
            ? 'border-red-500 ring-4 ring-red-100 shadow-lg scale-105 z-10 bg-white print:scale-100 print:shadow-none print:ring-2'
            : 'border-slate-200 bg-slate-50 opacity-60 print:opacity-75',
          color === 'blue' && !isActive && 'bg-blue-50/50',
          color === 'green' && !isActive && 'bg-green-50/50',
          color === 'yellow' && !isActive && 'bg-yellow-50/50'
        )}
      >
        <p className="font-bold mb-1 text-slate-800">{title}</p>
        <p className="text-slate-600 whitespace-pre-line">{content}</p>
        {isActive && (
          <div className="mt-2 text-red-600 font-bold flex items-center gap-1 animate-pulse print:animate-none">
            <CheckCircle2 className="w-3 h-3 shrink-0" />
            ผู้ป่วยอยู่ในกลุ่มนี้
          </div>
        )}
      </div>
    );
  };

  const f = CLINICAL_CONTENT.FLOWCHART;

  return (
    <div className="space-y-8 mt-4 overflow-x-auto pb-4 print:overflow-visible print:pb-0 print:mt-2 print:space-y-3">
      <div className="min-w-[600px] print:min-w-0 print-avoid-break">
        <div className="bg-orange-100 text-orange-800 font-bold py-1 px-4 rounded-full w-fit mx-auto mb-4 text-xs print:mb-2">
          HBeAg-Positive
        </div>
        <div className="grid grid-cols-4 gap-3 print:gap-2">
          <Box id="pos_1" title={f.POS_1.title} content={f.POS_1.content} />
          <Box id="pos_2" title={f.POS_2.title} content={f.POS_2.content} />
          <Box id="pos_3" title={f.POS_3.title} content={f.POS_3.content} color="green" />
          <Box id="pos_4" title={f.POS_4.title} content={f.POS_4.content} />
        </div>
      </div>

      <div className="min-w-[600px] print:min-w-0 pt-6 border-t border-slate-200 print:pt-3 print-avoid-break">
        <div className="bg-orange-100 text-orange-800 font-bold py-1 px-4 rounded-full w-fit mx-auto mb-4 text-xs print:mb-2">
          HBeAg-Negative
        </div>
        <div className="grid grid-cols-3 gap-3 print:gap-2">
          <Box id="neg_1" title={f.NEG_1.title} content={f.NEG_1.content} />
          <Box id="neg_2" title={f.NEG_2.title} content={f.NEG_2.content} />
          <Box id="neg_3" title={f.NEG_3.title} content={f.NEG_3.content} color="green" />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [formInput, setFormInput] = useState<PatientFormInput>(INITIAL_FORM);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [evaluatedAt, setEvaluatedAt] = useState<string | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<'opd' | 'wording' | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValidationError(null);
    setFormInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validatePatientInput(formInput);
    if (!validation.data) {
      setValidationError(validation.error || 'กรุณาตรวจสอบข้อมูลที่กรอกใหม่อีกครั้ง');
      return;
    }

    setValidationError(null);
    const evaluation = calculateLiverFibrosis(validation.data);
    setResult(evaluation);
    setEvaluatedAt(
      new Date().toLocaleString('th-TH', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    );
    setCopiedTarget(null);
  };

  const handleEditInputs = () => {
    setResult(null);
    setCopiedTarget(null);
  };

  const handleReset = () => {
    setFormInput(INITIAL_FORM);
    setValidationError(null);
    setResult(null);
    setEvaluatedAt(null);
    setCopiedTarget(null);
  };

  const handleCopy = async (text: string, target: 'opd' | 'wording') => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (copied) {
      setCopiedTarget(target);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedTarget(null);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12 print:bg-white print:pb-0">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30 print:hidden">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="font-extrabold tracking-tight text-slate-900 leading-tight text-sm sm:text-base truncate">
                HBV Fibrosis Calculator
              </h1>
              <p className="text-[11px] text-slate-500 font-medium truncate">
                APRI &amp; FIB-4 Clinical Assessment
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors shrink-0"
            title="เริ่มใหม่"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            เริ่มใหม่
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-6 print:max-w-none print:px-0 print:pt-0">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex gap-3">
                <Info className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-sm text-emerald-800 leading-relaxed">
                  เครื่องมือคำนวณ APRI และ FIB-4 พร้อมระบบ Clinical Decision Support ตามแนวทางเวชปฏิบัติ
                </p>
              </div>

              {validationError && (
                <div
                  role="alert"
                  className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex gap-3 text-rose-800"
                >
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <p className="text-sm font-medium leading-relaxed">{validationError}</p>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
              >
                <div className="p-6 space-y-6">
                  {/* Basic Info Section */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <User className="w-4 h-4 text-slate-400" />
                        อายุ (ปี)
                      </label>
                      <input
                        type="number"
                        name="age"
                        required
                        min="1"
                        max="120"
                        step="any"
                        value={formInput.age}
                        onChange={handleInputChange}
                        placeholder="เช่น 45"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-slate-400" />
                        AST ULN
                      </label>
                      <input
                        type="number"
                        name="astUln"
                        required
                        min="0.1"
                        step="any"
                        value={formInput.astUln}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-slate-400" />
                        ALT ULN
                      </label>
                      <input
                        type="number"
                        name="altUln"
                        required
                        min="0.1"
                        step="any"
                        value={formInput.altUln}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                  </div>

                  {/* Lab Results Section */}
                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                      ผลการตรวจเลือด
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-500">AST (IU/L)</label>
                        <input
                          type="number"
                          name="ast"
                          required
                          min="0.1"
                          step="any"
                          value={formInput.ast}
                          onChange={handleInputChange}
                          placeholder="เช่น 38"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-500">ALT (IU/L)</label>
                        <input
                          type="number"
                          name="alt"
                          required
                          min="0.1"
                          step="any"
                          value={formInput.alt}
                          onChange={handleInputChange}
                          placeholder="เช่น 42"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-500">Platelet (10⁹/L)</label>
                        <input
                          type="number"
                          name="platelet"
                          required
                          min="0.1"
                          step="any"
                          value={formInput.platelet}
                          onChange={handleInputChange}
                          placeholder="เช่น 220"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Optional Section */}
                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                      ข้อมูลไวรัส (สำคัญสำหรับการเลือกแผนการรักษา)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-500">HBeAg Status</label>
                        <select
                          name="hbeag"
                          value={formInput.hbeag}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none appearance-none"
                        >
                          <option value="">ไม่ระบุ</option>
                          <option value="Positive">Positive</option>
                          <option value="Negative">Negative</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-500">HBV DNA (IU/mL)</label>
                        <input
                          type="text"
                          name="hbvDna"
                          value={formInput.hbvDna}
                          onChange={handleInputChange}
                          placeholder="เช่น 2000, < 20, Undetectable"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                        <p className="text-[11px] text-slate-400">
                          รองรับตัวเลข, เครื่องหมาย &lt; / &gt;, สัญกรณ์วิทยาศาสตร์ (1.5 x 10^5) หรือ Undetectable
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-200">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl font-bold text-white shadow-lg shadow-emerald-200 bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                  >
                    ประเมินและวางแผนการรักษา
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 print:space-y-2"
            >
              {/* Print-only Clinical Header */}
              <div className="hidden print:flex items-center justify-between border-b-2 border-slate-800 pb-2 mb-3">
                <div>
                  <h1 className="text-base font-bold text-slate-900">
                    รายงานผลการประเมินพังผืดตับ (HBV Fibrosis Calculator)
                  </h1>
                  <p className="text-xs text-slate-600">พัฒนาโดย พญ.อมลวรรณ มณีไชยวุฒิ</p>
                </div>
                {evaluatedAt && (
                  <p className="text-xs text-slate-600">วันที่ประเมิน: {evaluatedAt}</p>
                )}
              </div>

              {/* Results Summary Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden print:rounded-none print:shadow-none print:border-0">
                <div className="p-6 md:p-8 print:p-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-100 print:mb-3 print:pb-2">
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-100 p-2 rounded-full print:hidden">
                        <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-slate-800 print:text-base">
                          ผลการประเมินทางคลินิก
                        </h2>
                        <p className="text-sm text-slate-500 print:text-xs">
                          คำนวณตามสูตรมาตรฐาน APRI & FIB-4
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          'px-3 py-1.5 rounded-full text-xs font-bold border',
                          STAGE_BADGE_STYLES[result.stageKey]
                        )}
                      >
                        {result.staging}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(formatOpdSummary(result), 'opd')}
                        className="print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors"
                      >
                        {copiedTarget === 'opd' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            คัดลอกแล้ว
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            คัดลอกสรุปผล OPD
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Patient Context Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 print:grid-cols-4 gap-4 print:gap-2 mb-8 print:mb-3">
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 print:p-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">อายุ</p>
                      <p className="text-sm font-semibold text-slate-700 print:text-xs">{result.age} ปี</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 print:p-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">HBeAg Status</p>
                      <p className="text-sm font-semibold text-slate-700 print:text-xs">
                        {result.hbeag || 'ไม่ระบุ'}
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 print:p-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">HBV DNA</p>
                      <p className="text-sm font-semibold text-slate-700 print:text-xs">
                        {result.hbvDnaDisplay}
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 print:p-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">ALT Level</p>
                      <p className="text-sm font-semibold text-slate-700 print:text-xs">
                        {result.alt} ({(result.alt / result.altUln).toFixed(1)}x ULN)
                      </p>
                    </div>
                  </div>

                  <div className="space-y-10 print:space-y-3">
                    {/* Scores Section */}
                    <section className="print-avoid-break">
                      <h3 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 print:mb-2 print:text-xs">
                        <Calculator className="w-4 h-4" />
                        ผลการคำนวณ (Calculation Results)
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-4 print:gap-2">
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 print:p-3">
                          <p className="text-xs font-semibold text-slate-500 mb-1">APRI Score</p>
                          <p className="text-2xl font-bold text-emerald-700 print:text-lg">
                            {result.apri.toFixed(3)}
                          </p>
                          <p className="text-xs text-slate-500 mt-2 leading-relaxed print:mt-1">
                            {result.apriInterpretation}
                          </p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 print:p-3">
                          <p className="text-xs font-semibold text-slate-500 mb-1">FIB-4 Score</p>
                          <p className="text-2xl font-bold text-emerald-700 print:text-lg">
                            {result.fib4.toFixed(3)}
                          </p>
                          <p className="text-xs text-slate-500 mt-2 leading-relaxed print:mt-1">
                            {result.fib4Interpretation}
                          </p>
                        </div>
                      </div>
                    </section>

                    {/* Flowchart Section */}
                    <section className="pt-6 border-t border-slate-100 print:pt-3">
                      <h3 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 print:mb-1 print:text-xs">
                        <Activity className="w-4 h-4" />
                        แผนภาพการตัดสินใจ (Treatment Algorithm)
                      </h3>
                      <p className="text-xs text-slate-500 mb-4 italic print:mb-2">
                        {result.activeBoxId
                          ? '* ระบบไฮไลท์กรอบสีแดงในช่องที่ตรงกับข้อมูลของผู้ป่วยตามอัลกอริทึม'
                          : '* แสดงแผนภาพแนวทางการตัดสินใจอ้างอิงตาม HBeAg และระดับ ALT / HBV DNA'}
                      </p>

                      {result.flowchartNotice && (
                        <div
                          className={cn(
                            'mb-4 p-3.5 rounded-xl border flex gap-3 text-xs leading-relaxed print:mb-2 print:p-2',
                            result.flowchartNotice.type === 'warning'
                              ? 'bg-amber-50 border-amber-200 text-amber-900'
                              : 'bg-sky-50 border-sky-200 text-sky-900'
                          )}
                        >
                          {result.flowchartNotice.type === 'warning' ? (
                            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          ) : (
                            <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <p className="font-bold">{result.flowchartNotice.title}</p>
                            <p className="mt-0.5">{result.flowchartNotice.message}</p>
                          </div>
                        </div>
                      )}

                      <GuidelineFlowchart activeId={result.activeBoxId} />
                    </section>

                    {/* Recommendations Section */}
                    <section className="pt-6 border-t border-slate-100 print:pt-3 print-avoid-break">
                      <h3 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 print:mb-2 print:text-xs">
                        <ClipboardList className="w-4 h-4" />
                        แผนการดูแลรักษา (Next Steps)
                      </h3>
                      <ul className="space-y-3 print:space-y-1.5">
                        {result.recommendations.map((rec, idx) => (
                          <li
                            key={idx}
                            className="flex gap-3 text-slate-700 text-sm leading-relaxed print:text-xs"
                          >
                            <ArrowRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </section>

                    {/* Patient Wording Section */}
                    <section className="pt-6 border-t border-slate-100 print:pt-3 print-avoid-break">
                      <div className="flex items-center justify-between gap-3 mb-4 print:mb-2">
                        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider print:text-xs">
                          <MessageSquare className="w-4 h-4" />
                          ชุดคำพูดสำหรับสื่อสารกับผู้ป่วย (Patient Wording)
                        </h3>
                        <button
                          type="button"
                          onClick={() => handleCopy(result.patientWording, 'wording')}
                          className="print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors shrink-0"
                        >
                          {copiedTarget === 'wording' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              คัดลอกแล้ว
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              คัดลอกคำพูด
                            </>
                          )}
                        </button>
                      </div>
                      <div className="p-5 bg-slate-50 rounded-2xl border-l-4 border-emerald-500 italic text-slate-700 leading-loose print:p-3 print:text-xs print:leading-relaxed">
                        "{result.patientWording}"
                      </div>
                    </section>
                  </div>
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-3 print:hidden">
                  <button
                    type="button"
                    onClick={handleEditInputs}
                    className="flex-1 py-4 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
                  >
                    <Pencil className="w-4 h-4" />
                    แก้ไขข้อมูล
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex-1 py-4 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-5 h-5" />
                    เริ่มการประเมินเคสใหม่
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex-1 py-4 bg-emerald-600 rounded-xl font-bold text-white hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all flex items-center justify-center gap-2"
                  >
                    <Printer className="w-5 h-5" />
                    พิมพ์รายงาน
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Credit & Version */}
        <ClinicalFooter activeApp="hbv" version="1.1" />
      </main>
    </div>
  );
}
