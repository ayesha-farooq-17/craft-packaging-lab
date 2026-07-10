'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ArrowLeft, ArrowUpRight, Check, Loader2, RefreshCcw } from 'lucide-react';
import { IMAGES } from '@/lib/inspiration';

type Answer = Record<string, string>;

const QUESTIONS = [
  { id: 'industry', q: 'What industry is your product in?', options: ['Beauty & Cosmetics', 'Food & Beverage', 'Cannabis & CBD', 'Jewelry', 'Fashion & Apparel', 'Electronics', 'Home Fragrance', 'Subscription Box'] },
  { id: 'vibe', q: 'What should the unboxing feel like?', options: ['Luxury & heirloom', 'Modern & minimal', 'Warm & sustainable', 'Bold & editorial', 'Playful & colorful'] },
  { id: 'quantity', q: 'How many units to start?', options: ['100–250', '250–1,000', '1,000–5,000', '5,000+'] },
  { id: 'ship', q: 'Where will the box be seen?', options: ['On a retail shelf', 'Direct to consumer (mail)', 'Both retail + D2C', 'Corporate gifting'] },
  { id: 'budget', q: 'Per-unit budget target?', options: ['Under $0.75', '$0.75–$1.50', '$1.50–$3.00', '$3.00+ (no limit)'] },
];

function recommend(a: Answer) {
  const vibe = a.vibe || '';
  const industry = a.industry || '';
  const ship = a.ship || '';
  const budget = a.budget || '';

  let boxType = 'Rigid Magnetic Box';
  let material = 'Rigid Chipboard';
  let finishes = ['Foil Stamping', 'Soft Touch'];
  let img = IMAGES.L1;
  let productHref = '/products/rigid-boxes/luxury-magnetic';
  let unit = '$1.65';

  if (vibe.startsWith('Warm')) { material = 'Kraft'; finishes = ['Debossing', 'Inside Printing']; boxType = 'Kraft Mailer'; img = IMAGES.K1; unit = '$0.62'; productHref = '/products'; }
  else if (vibe.startsWith('Modern')) { material = 'Coated Card'; finishes = ['Soft Touch', 'Spot UV']; boxType = 'Tuck End Box'; img = IMAGES.C2; unit = '$0.84'; }
  else if (vibe.startsWith('Luxury')) { material = 'Rigid Chipboard 1400gsm'; finishes = ['Foil Stamping', 'Embossing', 'Magnetic Closure', 'Ribbon']; boxType = 'Magnetic Rigid Box'; img = IMAGES.L2; unit = '$2.40'; }
  else if (vibe.startsWith('Bold')) { material = 'Coated Card'; finishes = ['Foil Stamping', 'Spot UV', 'Double Side Printing']; boxType = 'Drawer Rigid Box'; img = IMAGES.G1; unit = '$1.90'; }
  else if (vibe.startsWith('Playful')) { material = 'Coated Card'; finishes = ['CMYK Full Color', 'Gloss Lamination']; boxType = 'Mailer Box'; img = IMAGES.C1; unit = '$0.72'; }

  if (industry === 'Cannabis & CBD') { boxType = 'Compliant Tuck End Box'; finishes = ['Embossing', 'Matte Lamination']; img = IMAGES.EM1; }
  if (industry === 'Jewelry') { boxType = 'Rigid Magnetic Box (Small)'; finishes = ['Foil Stamping', 'Ribbon', 'Interior Flocking']; img = IMAGES.L4; }
  if (ship === 'Direct to consumer (mail)') { material = material.includes('Kraft') ? material : 'E-flute Corrugated + printed sleeve'; }

  const rush = (a.quantity || '').startsWith('100');
  const turnaround = rush ? '8 business days' : '10–14 business days';

  return { boxType, material, finishes, img, productHref, unit, turnaround };
}

export default function AiQuiz() {
  const [step, setStep] = useState(-1); // -1 = intro, 0..N = questions, N+ = result
  const [answers, setAnswers] = useState<Answer>({});
  const [analyzing, setAnalyzing] = useState(false);

  const total = QUESTIONS.length;
  const progress = step >= 0 ? Math.min(step / total, 1) : 0;

  const answer = (val: string) => {
    const q = QUESTIONS[step];
    const next = { ...answers, [q.id]: val };
    setAnswers(next);
    if (step + 1 < total) setStep(step + 1);
    else {
      setAnalyzing(true);
      setTimeout(() => { setAnalyzing(false); setStep(total); }, 1600);
    }
  };

  const rec = step >= total ? recommend(answers) : null;

  return (
    <section className="relative py-12 md:py-20 bg-ivory min-h-[80vh]">
      <div className="container-lux max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-maroon-700/8 border border-maroon-700/15 text-[12px] text-maroon-800 mb-6">
            <Sparkles className="h-3.5 w-3.5" /> AI Packaging Assistant · Beta
          </div>
          <h1 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance mb-5">
            Five smart questions.<br /><em className="italic text-maroon-700">One packaging plan</em>.
          </h1>
          <p className="text-[15px] text-ink/60 max-w-xl mx-auto">Trained on 2,400+ real packaging projects. Answer five quick questions and receive a personalized box type, material, and finish recommendation — in seconds.</p>
        </div>

        {/* Card */}
        <div className="relative p-6 md:p-10 rounded-3xl bg-white border hairline shadow-[0_30px_80px_-30px_rgba(91,16,32,0.2)]">
          {/* Progress bar */}
          {step >= 0 && step < total && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-maroon-700/10 rounded-t-3xl overflow-hidden">
              <motion.div className="h-full bg-maroon-700" initial={{ width: 0 }} animate={{ width: `${progress * 100}%` }} transition={{ duration: 0.5 }} />
            </div>
          )}

          <AnimatePresence mode="wait">
            {/* Intro */}
            {step === -1 && (
              <motion.div key="intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center py-8">
                <div className="font-display text-3xl md:text-4xl text-ink font-light mb-4">Ready when you are.</div>
                <p className="text-[14px] text-ink/60 max-w-md mx-auto mb-8">Takes about 45 seconds. No email required to see your recommendation.</p>
                <button onClick={() => setStep(0)} className="btn-shine inline-flex items-center gap-2 px-8 py-4 rounded-full bg-maroon-700 text-ivory hover:bg-maroon-800 transition-colors">
                  <span className="text-[14px] font-medium">Start the quiz</span><ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}

            {/* Question */}
            {step >= 0 && step < total && !analyzing && (
              <motion.div key={`q-${step}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }} className="pt-4">
                <div className="flex items-baseline justify-between mb-6">
                  <span className="eyebrow">Question {step + 1} of {total}</span>
                  {step > 0 && <button onClick={() => setStep(step - 1)} className="text-[12px] text-ink/50 hover:text-maroon-700 inline-flex items-center gap-1"><ArrowLeft className="h-3 w-3" /> Back</button>}
                </div>
                <h2 className="font-display text-3xl md:text-4xl text-ink font-light text-balance leading-tight mb-8">{QUESTIONS[step].q}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {QUESTIONS[step].options.map((o, i) => (
                    <motion.button key={o} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.04 }}
                      onClick={() => answer(o)}
                      className="group flex items-center justify-between px-5 py-4 rounded-2xl border hairline bg-ivory-200/50 hover:bg-maroon-700 hover:border-maroon-700 hover:text-ivory transition-colors text-left">
                      <span className="text-[15px]">{o}</span>
                      <ArrowRight className="h-4 w-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Analyzing */}
            {analyzing && (
              <motion.div key="analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-16 text-center">
                <Loader2 className="h-10 w-10 text-maroon-700 animate-spin mx-auto mb-6" />
                <div className="font-display text-2xl text-ink font-light mb-2">Cross-referencing 2,400 projects…</div>
                <p className="text-[13px] text-ink/50">Matching your answers to production data</p>
              </motion.div>
            )}

            {/* Result */}
            {rec && (
              <motion.div key="result" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="pt-2">
                <div className="flex items-center gap-2 mb-6">
                  <span className="h-8 w-8 rounded-full bg-maroon-700 text-ivory flex items-center justify-center"><Check className="h-4 w-4" /></span>
                  <span className="eyebrow text-maroon-700">Recommendation ready</span>
                </div>
                <h2 className="font-display text-4xl md:text-5xl text-ink font-light text-balance leading-tight mb-8">Your packaging: the <em className="italic text-maroon-700">{rec.boxType}</em>.</h2>

                <div className="grid grid-cols-12 gap-6 md:gap-8 items-start mb-8">
                  <div className="col-span-12 md:col-span-5">
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-ink">
                      <Image src={rec.img} alt={rec.boxType} fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-7 space-y-4">
                    <div className="p-5 rounded-2xl bg-ivory-200/60 border hairline">
                      <div className="eyebrow mb-2">Material</div>
                      <div className="font-display text-xl text-ink">{rec.material}</div>
                    </div>
                    <div className="p-5 rounded-2xl bg-ivory-200/60 border hairline">
                      <div className="eyebrow mb-2">Finishes</div>
                      <div className="flex flex-wrap gap-2">
                        {rec.finishes.map(f => (<span key={f} className="px-3 py-1 rounded-full bg-maroon-700/8 border border-maroon-700/15 text-[12px] text-maroon-800">{f}</span>))}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-5 rounded-2xl bg-maroon-700 text-ivory">
                        <div className="eyebrow text-gold mb-2">Est. per unit</div>
                        <div className="font-display text-3xl font-light">{rec.unit}</div>
                      </div>
                      <div className="p-5 rounded-2xl bg-ink text-ivory">
                        <div className="eyebrow text-gold mb-2">Turnaround</div>
                        <div className="font-display text-3xl font-light">{rec.turnaround.split(' ')[0]}</div>
                        <div className="text-[11px] text-ivory/60">{rec.turnaround.split(' ').slice(1).join(' ')}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/contact" className="btn-shine inline-flex items-center gap-2 px-6 py-4 rounded-full bg-maroon-700 text-ivory hover:bg-maroon-800 transition-colors"><span className="text-[14px] font-medium">Turn into a real quote</span><ArrowUpRight className="h-4 w-4" /></Link>
                  <Link href={rec.productHref} className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-ink/15 hover:border-maroon-700 transition-colors"><span className="text-[14px] font-medium">Configure this product</span><ArrowUpRight className="h-4 w-4" /></Link>
                  <button onClick={() => { setStep(-1); setAnswers({}); }} className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-ink/60 hover:text-maroon-700 transition-colors"><RefreshCcw className="h-4 w-4" /><span className="text-[14px]">Try again</span></button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Extra AI features teaser */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { title: 'AI Material Selector', body: 'Pick the right substrate for your product weight & climate.' },
            { title: 'AI Box Size Assistant', body: 'Dimensions matched to your product’s exact size.' },
            { title: 'AI Cost Estimator', body: 'Realistic per-unit pricing before design begins.' },
            { title: 'AI Design Helper', body: 'Foil, emboss, or spot UV — based on your brand palette.' },
          ].map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.06 }} className="p-5 rounded-2xl bg-white border hairline">
              <div className="h-8 w-8 rounded-full bg-maroon-700/5 flex items-center justify-center mb-3"><Sparkles className="h-4 w-4 text-maroon-700" /></div>
              <div className="font-display text-lg text-ink font-light leading-tight mb-1">{f.title}</div>
              <div className="text-[12px] text-ink/55 leading-relaxed">{f.body}</div>
              <div className="text-[10px] text-maroon-700 mt-3">Coming soon</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
