'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import PageHero from '@/components/shared/PageHero';
import { ArrowUpRight, Mail, Phone, MessageCircle, MapPin, Check } from 'lucide-react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', product: 'Mailer Boxes', quantity: '500', message: '' });

  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let&apos;s <em className="italic text-maroon-700">talk</em> packaging.</>}
        subtitle="A packaging engineer will personally review your brief and reply within 2 business hours. No forms passed to sales pipelines."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-lux grid grid-cols-12 gap-8">
          {/* Form */}
          <div className="col-span-12 lg:col-span-7">
            <div className="p-8 md:p-10 rounded-3xl bg-white border hairline">
              {!sent ? (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="eyebrow block mb-2">Name</label>
                      <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-5 py-3.5 rounded-full border hairline bg-ivory-100 text-ink focus:outline-none focus:border-maroon-700 text-[14px]" />
                    </div>
                    <div>
                      <label className="eyebrow block mb-2">Company</label>
                      <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="w-full px-5 py-3.5 rounded-full border hairline bg-ivory-100 text-ink focus:outline-none focus:border-maroon-700 text-[14px]" />
                    </div>
                  </div>
                  <div>
                    <label className="eyebrow block mb-2">Email</label>
                    <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-5 py-3.5 rounded-full border hairline bg-ivory-100 text-ink focus:outline-none focus:border-maroon-700 text-[14px]" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="eyebrow block mb-2">Product</label>
                      <select value={form.product} onChange={e => setForm({ ...form, product: e.target.value })} className="w-full px-5 py-3.5 rounded-full border hairline bg-ivory-100 text-ink focus:outline-none focus:border-maroon-700 text-[14px]">
                        {['Mailer Boxes','Rigid Boxes','Corrugated','Cosmetic','Food','CBD','Retail','Shipping','Custom'].map(p => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="eyebrow block mb-2">Approx. quantity</label>
                      <select value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} className="w-full px-5 py-3.5 rounded-full border hairline bg-ivory-100 text-ink focus:outline-none focus:border-maroon-700 text-[14px]">
                        {['100','250','500','1,000','2,500','5,000','10,000+'].map(q => <option key={q}>{q}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="eyebrow block mb-2">Project brief</label>
                    <textarea rows={5} required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Materials, finishes, timeline, launch date, references — anything relevant."
                      className="w-full px-5 py-4 rounded-2xl border hairline bg-ivory-100 text-ink focus:outline-none focus:border-maroon-700 text-[14px]" />
                  </div>
                  <button type="submit" className="btn-shine group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-maroon-700 text-ivory hover:bg-maroon-800 transition-colors">
                    <span className="text-[14px] font-medium">Send brief</span><ArrowUpRight className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                  </button>
                  <p className="text-[11px] text-ink/50">We’ll reply within 2 business hours — by a real packaging engineer, not a bot.</p>
                </form>
              ) : (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
                  <div className="h-16 w-16 rounded-full bg-maroon-700 text-ivory flex items-center justify-center mx-auto mb-6"><Check className="h-7 w-7" /></div>
                  <h3 className="font-display text-3xl md:text-4xl text-ink font-light mb-3">Brief received.</h3>
                  <p className="text-[15px] text-ink/60 max-w-md mx-auto">A packaging engineer will personally review and reply to {form.email || 'your inbox'} within 2 business hours.</p>
                </motion.div>
              )}
            </div>
          </div>

          {/* Right rail contact info */}
          <div className="col-span-12 lg:col-span-5 lg:pl-4 space-y-4">
            <div className="p-6 rounded-2xl bg-ink text-ivory">
              <div className="flex items-center gap-3 mb-4"><MessageCircle className="h-5 w-5 text-gold" /><span className="eyebrow text-gold">Live chat</span></div>
              <p className="text-[14px] text-ivory/75 mb-4">A real packaging engineer, weekdays 6am–10pm ET.</p>
              <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gold text-maroon-900 text-[13px] font-medium">Start chat <ArrowUpRight className="h-3.5 w-3.5" /></button>
            </div>
            <div className="p-6 rounded-2xl bg-white border hairline">
              <div className="flex items-center gap-3 mb-4"><Mail className="h-5 w-5 text-maroon-700" /><span className="eyebrow">Email</span></div>
              <a href="mailto:hello@custompackaginglane.com" className="font-display text-xl text-ink hover:text-maroon-700 transition-colors">hello@custompackaginglane.com</a>
              <p className="text-[12px] text-ink/50 mt-1">Reply within 2 business hours</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-white border hairline">
                <div className="flex items-center gap-3 mb-3"><MapPin className="h-5 w-5 text-maroon-700" /><span className="eyebrow">Newark</span></div>
                <p className="text-[13px] text-ink leading-relaxed">14 Ferry Street<br />Newark NJ 07105<br /><span className="text-ink/60">+1 (973) 555-0142</span></p>
              </div>
              <div className="p-6 rounded-2xl bg-white border hairline">
                <div className="flex items-center gap-3 mb-3"><MapPin className="h-5 w-5 text-maroon-700" /><span className="eyebrow">Rotterdam</span></div>
                <p className="text-[13px] text-ink leading-relaxed">Wilhelminakade 91<br />3072 AP Rotterdam<br /><span className="text-ink/60">+31 (0)10 555 0142</span></p>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-maroon-700 text-ivory">
              <div className="flex items-center gap-3 mb-4"><Phone className="h-5 w-5 text-gold" /><span className="eyebrow text-gold">Book a call</span></div>
              <p className="text-[14px] text-ivory/80 mb-4">15 minutes with a senior packaging engineer, on your schedule.</p>
              <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ivory text-maroon-800 text-[13px] font-medium">Book strategy call <ArrowUpRight className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
