import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Calendar, ChevronLeft, ChevronRight, Check, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { INTEREST_SERVICES, SITE_INFO } from '../data/siteData';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function CustomDatePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    if (open) document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const selectDate = (d) => {
    const mStr = String(month + 1).padStart(2, '0');
    const dStr = String(d).padStart(2, '0');
    onChange(`${year}-${mStr}-${dStr}`);
    setOpen(false);
  };

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
  };

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full h-[44px] px-3.5 rounded-lg bg-[#F4F5F0] dark:bg-white/5 border border-black/10 dark:border-white/10 text-left text-[13px] font-medium flex items-center justify-between hover:border-[#47A24A] transition-colors cursor-pointer"
      >
        <span className={value ? '' : 'text-neutral-400'}>{value || 'MM/DD/YYYY'}</span>
        <Calendar className="w-4 h-4 text-[#47A24A]" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="absolute left-0 top-full mt-2 w-[270px] rounded-2xl bg-white dark:bg-[#0E110F] border border-black/10 dark:border-white/15 shadow-2xl p-3.5 z-50"
          >
            <div className="flex items-center justify-between mb-2.5">
              <button type="button" onClick={prevMonth} className="w-7 h-7 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/10 flex items-center justify-center cursor-pointer">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold">{MONTHS[month]} {year}</span>
              <button type="button" onClick={nextMonth} className="w-7 h-7 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/10 flex items-center justify-center cursor-pointer">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center mb-1">
              {DAYS.map((d) => (
                <span key={d} className="text-[10px] font-bold text-neutral-400">{d}</span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {Array.from({ length: firstDay }).map((_, idx) => <span key={`e-${idx}`} />)}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const day = idx + 1;
                const formatted = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const selected = value === formatted;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => selectDate(day)}
                    className={`h-8 w-8 mx-auto rounded-lg text-xs font-semibold cursor-pointer ${
                      selected ? 'bg-[#47A24A] text-white' : 'hover:bg-[#47A24A]/15 hover:text-[#47A24A]'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-black/10 dark:border-white/10 text-xs">
              <button type="button" onClick={() => { onChange(''); setOpen(false); }} className="text-neutral-400 hover:text-red-500 font-semibold px-2 py-1 cursor-pointer">
                Clear
              </button>
              <button
                type="button"
                onClick={() => {
                  const t = new Date();
                  setYear(t.getFullYear());
                  setMonth(t.getMonth());
                  onChange(`${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`);
                  setOpen(false);
                }}
                className="font-bold text-[#47A24A] px-2 py-1 cursor-pointer"
              >
                Today
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactSection() {
  const [selectedService, setSelectedService] = useState('Branding & Identity');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    projectGoals: '',
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      setForm((f) => ({ ...f, phone: value.replace(/[^0-9+\-\s]/g, '').slice(0, 16) }));
      return;
    }
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    if (!form.fullName.trim() || !form.email.trim()) {
      setError('Full name and email address are required.');
      return;
    }
    const digits = form.phone.replace(/\D/g, '');
    const normalized = digits.startsWith('977') && digits.length === 13 ? digits.slice(3) : digits;
    if (normalized.length !== 10) {
      setError('Phone number must be exactly 10 digits (e.g. 98XXXXXXXX or +977 98XXXXXXXX).');
      return;
    }
    if (!form.preferredDate.trim()) {
      setError('Please select a preferred date for your consultation.');
      return;
    }
    setSuccess(true);
    setSelectedService('Branding & Identity');
    setForm({ fullName: '', email: '', phone: '', preferredDate: '', projectGoals: '' });
    setTimeout(() => setSuccess(false), 7000);
  };

  return (
    <section id="contact" className="relative z-20 w-full py-16 sm:py-22 px-4 sm:px-6 border-t border-black/10 dark:border-white/10">
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            className="fixed top-6 right-4 sm:right-8 z-[999] max-w-[360px] rounded-2xl bg-[#111311] text-white border border-[#47A24A] shadow-2xl p-4 flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-[#47A24A] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold">Inquiry Dispatched!</div>
              <p className="text-xs text-neutral-300 mt-0.5">
                Thank you! Your inquiry has been sent successfully. We'll be in touch within 24 hours.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1220px] mx-auto surface-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Info Panel (Day: Soft White/Sage, Night: Deep Night) */}
        <div className="lg:col-span-5 bg-[#F2F7F2] dark:bg-[#111311] text-[#111311] dark:text-white border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 p-7 sm:p-10 flex flex-col justify-between gap-8">
          <div>
            <span className="font-mono-tech text-[10.5px] font-bold tracking-[0.2em] text-[#47A24A] uppercase">
              08 // START A PROJECT
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight mt-2 mb-3">
              Got a vision? <br />
              <span className="font-editorial italic font-normal text-[#47A24A]">Let's Connect.</span>
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Tell us about your product vision, timeline, or system requirements. Our engineering team will review your scope and respond within 24 hours.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { label: 'DIRECT CALL', value: SITE_INFO.phone, href: 'tel:+9779761424028', icon: Phone },
              { label: 'OFFICIAL DISPATCH', value: SITE_INFO.email, href: `mailto:${SITE_INFO.email}`, icon: Mail },
              { label: 'HEADQUARTERS', value: SITE_INFO.address, href: SITE_INFO.mapsUrl, icon: MapPin, ext: true },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.ext ? '_blank' : undefined}
                  rel={item.ext ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/10 hover:border-[#47A24A] transition-all shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#47A24A]/15 text-[#47A24A] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[9.5px] font-bold uppercase text-[#47A24A]">
                      {item.label}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#111311] dark:text-white">{item.value}</div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 p-7 sm:p-10 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="fullName" className="text-xs font-bold">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={handleChange}
                placeholder="Your full name"
                className="h-[44px] px-3.5 rounded-lg bg-[#F4F5F0] dark:bg-white/5 border border-black/10 dark:border-white/10 text-[13px] focus:outline-none focus:border-[#47A24A]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-xs font-bold">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="h-[44px] px-3.5 rounded-lg bg-[#F4F5F0] dark:bg-white/5 border border-black/10 dark:border-white/10 text-[13px] focus:outline-none focus:border-[#47A24A]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="phone" className="text-xs font-bold">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="98XXXXXXXX"
                className="h-[44px] px-3.5 rounded-lg bg-[#F4F5F0] dark:bg-white/5 border border-black/10 dark:border-white/10 text-[13px] focus:outline-none focus:border-[#47A24A]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold">Preferred Date</label>
              <CustomDatePicker
                value={form.preferredDate}
                onChange={(val) => setForm((f) => ({ ...f, preferredDate: val }))}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold">I'm interested in...</span>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2">
              {INTEREST_SERVICES.map((svc) => {
                const active = selectedService === svc;
                return (
                  <button
                    key={svc}
                    type="button"
                    onClick={() => setSelectedService(svc)}
                    className={`h-[38px] px-2.5 rounded-lg text-[11.5px] font-semibold flex items-center justify-center gap-1 border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#47A24A] text-white border-[#47A24A]'
                        : 'bg-[#F4F5F0] dark:bg-white/5 text-neutral-700 dark:text-neutral-300 border-black/10 dark:border-white/10 hover:border-[#47A24A]'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                    <span className="truncate">{svc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="projectGoals" className="text-xs font-bold">Project Goals & Requirements</label>
            <textarea
              id="projectGoals"
              name="projectGoals"
              rows={3}
              value={form.projectGoals}
              onChange={handleChange}
              placeholder="Tell us a bit about your project goals, system architecture, or timeline..."
              className="w-full p-3.5 rounded-lg bg-[#F4F5F0] dark:bg-white/5 border border-black/10 dark:border-white/10 text-[13px] focus:outline-none focus:border-[#47A24A] resize-none"
            />
          </div>

          {success && (
            <div className="p-3 rounded-lg bg-[#47A24A]/10 border border-[#47A24A]/30 text-[#47A24A] flex items-center gap-2 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Thank you! Your inquiry has been sent successfully. We'll be in touch within 24 hours.</span>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 flex items-center gap-2 text-xs font-semibold">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full h-[48px] bg-[#47A24A] hover:bg-[#3d953f] text-white font-bold text-sm rounded-lg flex items-center justify-between px-5 shadow-md transition-all cursor-pointer group"
          >
            <span>Connect Now</span>
            <span className="w-7 h-7 rounded bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <Send className="w-3.5 h-3.5" />
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
