'use client';

import { motion } from 'framer-motion';
import { HeadphonesIcon, MessageCircle, Mail, Phone, Palette, Truck, Shield } from 'lucide-react';

const SUPPORT = [
  { icon: Palette, title: 'Free Design Assistance', body: 'A dedicated packaging designer creates your dieline and mockup at no charge.' },
  { icon: HeadphonesIcon, title: '24/7 Customer Support', body: 'Round-the-clock coverage from our Newark and Rotterdam client team.' },
  { icon: MessageCircle, title: 'Live Chat', body: 'Instant answers from a real packaging engineer, 6am–10pm ET, weekdays.' },
  { icon: Mail, title: 'Email', body: 'hello@custompackaginglane.com — replies within 2 business hours.' },
  { icon: Phone, title: 'Phone', body: '+1 (973) 555-0142 — direct line to your account manager.' },
  { icon: Truck, title: 'Free Shipping', body: 'Complimentary domestic shipping on orders of 500 units or more.' },
  { icon: Shield, title: 'Money-Back Confidence', body: 'If quality doesn’t meet the signed control sample, we reprint at no cost.' },
];

export default function SupportSection() {
  return (
    <section className="relative py-24 md:py-32 bg-ivory-200">
      <div className="container-lux">
        <div className="grid grid-cols-12 gap-6 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow mb-5">Support that ships with the boxes</p>
            <h2 className="h-display text-5xl md:text-6xl lg:text-7xl text-ink text-balance">
              Always on. <em className="italic text-maroon-700">Always human.</em>
            </h2>
          </div>
          <p className="col-span-12 md:col-span-4 md:col-start-9 md:pt-6 text-[15px] text-ink/60 max-w-md">
            Your project has a dedicated account manager, a packaging engineer, and a production lead — all reachable directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {SUPPORT.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06 }}
              whileHover={{ y: -4 }}
              className="group p-6 rounded-2xl bg-white border hairline hover:border-maroon-700 transition-all"
            >
              <div className="h-11 w-11 rounded-full bg-maroon-700/5 group-hover:bg-maroon-700 flex items-center justify-center mb-5 transition-all">
                <s.icon className="h-5 w-5 text-maroon-700 group-hover:text-gold transition-colors" />
              </div>
              <div className="font-display text-xl text-ink font-light mb-2">{s.title}</div>
              <p className="text-[13px] text-ink/60 leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
