import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaClock, FaCheckCircle, FaEnvelope, FaSpinner } from 'react-icons/fa';
import { useState } from 'react';

const OWNER_PHONE = '9373209203';
const OWNER_PHONE2 = '9405958551';
const OWNER_EMAIL = 'mohdmustakimkazi@gmail.com';
const API_URL = import.meta.env.VITE_API_URL || 'https://zulfiqar-events.onrender.com/api/contact';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [status, setStatus] = useState('idle');

  const onSubmit = async (data) => {
    setStatus('loading');
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        setStatus('success');
        reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const contacts = [
    { name: 'Mustakim Taj', role: 'Founder & Creative Director', phone: OWNER_PHONE },
    { name: 'Rehan Taj', role: 'Co-Founder & Operations Head', phone: OWNER_PHONE2 },
  ];

  return (
    <section id="contact" className="section-padding bg-neutral-50 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand/5 rounded-full blur-[150px]" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gold/5 rounded-full blur-[120px]" />

      <div className="container-luxury relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-semibold uppercase tracking-[0.2em]">Contact</span>
            <div className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-heading font-serif font-bold text-neutral-900 mb-4"
          >
            Let&apos;s Plan Your <span className="text-gradient-gold">Dream Event</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-500 text-lg"
          >
            Get a free consultation — no commitments, just ideas.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 lg:gap-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-1 lg:col-span-2 space-y-5"
          >
            <motion.div variants={itemVariants} className="glass-card-premium rounded-2xl p-6">
              <h4 className="font-bold text-neutral-900 mb-4 text-lg">Get in Touch Instantly</h4>
              <div className="space-y-3">
                <a
                  href={`tel:+91${OWNER_PHONE}`}
                  className="flex items-center gap-4 w-full py-3.5 px-5 rounded-xl gradient-brand text-white font-semibold hover:shadow-lg transition-all shadow-md"
                >
                  <FaPhoneAlt size={16} />
                  <div className="text-left">
                    <div className="text-sm opacity-80">Call Now</div>
                    <div className="text-lg">+91 {OWNER_PHONE}</div>
                  </div>
                </a>

                <a
                  href={`https://wa.me/91${OWNER_PHONE}?text=Hi%20Mustakim%2C%20I%20found%20your%20website%20and%20I'm%20interested%20in%20booking%20an%20event%20decoration.%20Can%20we%20discuss%3F`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 w-full py-3.5 px-5 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 hover:shadow-lg transition-all shadow-md"
                >
                  <FaWhatsapp size={20} />
                  <div className="text-left">
                    <div className="text-sm opacity-80">WhatsApp Direct</div>
                    <div className="text-lg">+91 {OWNER_PHONE}</div>
                  </div>
                </a>

                <a
                  href={`mailto:${OWNER_EMAIL}?subject=Event%20Inquiry%20-%20Zulfiqar%20Events&body=Hi%20Mustakim%2C%0A%0AI%20am%20interested%20in%20booking%20a%20decoration.%0A%0AEvent%20Type%3A%20%0AEvent%20Date%3A%20%0ALocation%3A%20%0A%0APlease%20get%20back%20to%20me.%0A%0AThank%20you.`}
                  className="flex items-center gap-4 w-full py-3.5 px-5 rounded-xl bg-neutral-900 text-white font-semibold hover:bg-neutral-800 hover:shadow-lg transition-all shadow-md"
                >
                  <FaEnvelope size={16} />
                  <div className="text-left">
                    <div className="text-sm opacity-80">Email Us</div>
                    <div className="text-sm">{OWNER_EMAIL}</div>
                  </div>
                </a>
              </div>
            </motion.div>

            {contacts.map((contact, i) => (
              <motion.div key={i} variants={itemVariants} className="glass-card-premium rounded-2xl p-5">
                <h4 className="font-bold text-neutral-900 mb-0.5">{contact.name}</h4>
                <p className="text-sm text-gold font-medium mb-3">{contact.role}</p>
                <div className="flex gap-2">
                  <a href={`tel:+91${contact.phone}`} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-neutral-50 rounded-xl text-sm font-medium text-neutral-700 hover:gradient-brand hover:text-white transition-all">
                    <FaPhoneAlt size={12} />
                    Call
                  </a>
                  <a href={`https://wa.me/91${contact.phone}?text=Hi%2C%20I%20want%20to%20book%20an%20event%20decoration`} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-green-50 rounded-xl text-sm font-medium text-green-700 hover:bg-green-500 hover:text-white transition-all">
                    <FaWhatsapp size={14} />
                    WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}

            <motion.div variants={itemVariants} className="space-y-3 px-1">
              <div className="flex items-center gap-3 text-sm text-neutral-600">
                <FaMapMarkerAlt className="text-gold flex-shrink-0" />
                <span>Nagpur, Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-neutral-600">
                <FaClock className="text-gold flex-shrink-0" />
                <span>Available 24/7 for bookings</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-1 lg:col-span-3 glass-card-premium rounded-3xl p-6 md:p-8 lg:p-10"
          >
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-5 animate-bounce">
                  <FaCheckCircle className="text-green-500 text-4xl" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-neutral-900 mb-2">Inquiry Sent!</h3>
                <p className="text-neutral-500 mb-6">We&apos;ve received your details.<br/>Expect a call within 30 minutes.</p>
                <div className="flex gap-3">
                  <a href={`https://wa.me/91${OWNER_PHONE}?text=Hi%2C%20I%20just%20submitted%20an%20inquiry%20on%20your%20website`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-500 text-white rounded-full text-sm font-semibold hover:bg-green-600 transition-colors">
                    <FaWhatsapp size={16} />
                    Chat on WhatsApp
                  </a>
                  <a href={`tel:+91${OWNER_PHONE}`} className="inline-flex items-center gap-2 px-5 py-2.5 gradient-brand text-white rounded-full text-sm font-semibold hover:shadow-lg transition-all">
                    <FaPhoneAlt size={12} />
                    Call Now
                  </a>
                </div>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-neutral-900 mb-1">Send Us Your Requirements</h3>
                <p className="text-sm text-neutral-500 mb-6">Fill out the form and we&apos;ll email you + call you back.</p>

                {status === 'error' && (
                  <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm">
                    Failed to send. Please try calling us directly at <a href={`tel:+91${OWNER_PHONE}`} className="font-bold underline">+91 {OWNER_PHONE}</a> or <a href={`https://wa.me/91${OWNER_PHONE}`} target="_blank" rel="noreferrer" className="font-bold underline">WhatsApp us</a>.
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Full Name *</label>
                      <input
                        {...register("name", { required: true })}
                        className="w-full bg-neutral-50/80 border border-neutral-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all"
                        placeholder="Your name"
                      />
                      {errors.name && <span className="text-brand text-xs mt-1 block">Required</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Mobile Number *</label>
                      <input
                        {...register("mobile", { required: true, pattern: /^[0-9]{10}$/ })}
                        className="w-full bg-neutral-50/80 border border-neutral-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all"
                        placeholder="10-digit mobile number"
                      />
                      {errors.mobile && <span className="text-brand text-xs mt-1 block">Valid 10-digit number required</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Event Type *</label>
                      <select
                        {...register("eventType", { required: true })}
                        className="w-full bg-neutral-50/80 border border-neutral-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all"
                      >
                        <option value="">Select event type</option>
                        <option>Wedding Decoration</option>
                        <option>Haldi Setup</option>
                        <option>Mehndi Decoration</option>
                        <option>Reception Decor</option>
                        <option>Birthday Party</option>
                        <option>Anniversary Surprise</option>
                        <option>Baby Shower</option>
                        <option>Corporate Event</option>
                        <option>Floral Decoration</option>
                        <option>Stage Decoration</option>
                        <option>Other</option>
                      </select>
                      {errors.eventType && <span className="text-brand text-xs mt-1 block">Required</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Event Date</label>
                      <input
                        type="date"
                        {...register("eventDate")}
                        className="w-full bg-neutral-50/80 border border-neutral-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Venue / Location</label>
                    <input
                      {...register("location")}
                      className="w-full bg-neutral-50/80 border border-neutral-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all"
                      placeholder="Venue name or city"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Your Message</label>
                    <textarea
                      {...register("message")}
                      rows="3"
                      className="w-full bg-neutral-50/80 border border-neutral-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/10 transition-all resize-none"
                      placeholder="Tell us about your dream event..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-4 rounded-xl font-semibold gradient-gold text-neutral-900 hover:shadow-lg transform hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {status === 'loading' ? (
                      <>
                        <FaSpinner className="animate-spin" size={16} />
                        Sending...
                      </>
                    ) : (
                      'Get Free Quote →'
                    )}
                  </button>
                  <p className="text-xs text-center text-neutral-400">Your details are sent directly to our email · We respond within 30 minutes</p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
