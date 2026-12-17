'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import { sendContact } from '@/api/api';

const ContactSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email'),
  mobile: z.string().min(10, 'Enter valid mobile number'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactValues = z.infer<typeof ContactSchema>;

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isSubmittingRef = useRef(false); // guard against double submission (React StrictMode)

  const form = useForm<ContactValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { name: '', email: '', mobile: '', message: '' },
  });

  async function onSubmit(values: ContactValues) {
    // Prevent duplicate calls from React StrictMode double-invoke
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;

    setStatus('idle');
    setErrorMessage(null);

    try {
      await sendContact(values);
      setStatus('success');
      form.reset();
    } catch (e: unknown) {
      // Ignore aborted/cancelled requests — not real errors
      if (e instanceof Error && e.name === 'AbortError') {
        isSubmittingRef.current = false;
        return;
      }
      setStatus('error');
      setErrorMessage(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      isSubmittingRef.current = false;
    }
  }

  return (
    <section id="Contacts" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 mt-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Contact Support
          </h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Our expert team is here to help with reservations, equipment specifications, and custom packages.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left Info Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4 p-6 glass rounded-2xl hover:border-gray-300 transition-colors">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-200 flex-shrink-0 text-brand-700">
                <FiMapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Our Office</h3>
                <p className="mt-2 text-gray-600">
                  Perinthalmanna
                  <br />
                  Malappuram, Kerala
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 glass rounded-2xl hover:border-gray-300 transition-colors">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-200 flex-shrink-0 text-brand-700">
                <FiMail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Email Address</h3>
                <p className="mt-2 text-gray-600">rfcameras7@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 glass rounded-2xl hover:border-gray-300 transition-colors">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-200 flex-shrink-0 text-brand-700">
                <FiPhone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Phone Support</h3>
                <p className="mt-2 text-gray-600">+91 9846967547</p>
              </div>
            </div>
          </motion.div>

          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-10 rounded-[2rem] shadow-xl border border-gray-200"
          >
            {status === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-green-50 text-green-700 border border-green-200 text-sm font-medium">
                Enquiry submitted successfully. We will get back to you soon.
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 border border-red-200 text-sm font-medium">
                {errorMessage || 'Something went wrong. Please try again.'}
              </div>
            )}

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>

              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  {...form.register('name')}
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 focus:bg-white transition-all text-gray-900 placeholder-gray-400"
                  placeholder="Enter Your Full Name"
                />
                {form.formState.errors.name && (
                  <p className="text-red-500 text-xs mt-2 font-medium">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  {...form.register('email')}
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 focus:bg-white transition-all text-gray-900 placeholder-gray-400"
                  placeholder="Enter Your Email Address"
                />
                {form.formState.errors.email && (
                  <p className="text-red-500 text-xs mt-2 font-medium">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>

              {/* Mobile */}
              <div>
                <label htmlFor="mobile" className="block text-sm font-semibold text-gray-700 mb-2">
                  Mobile Number
                </label>
                <input
                  id="mobile"
                  type="tel"
                  {...form.register('mobile')}
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 focus:bg-white transition-all text-gray-900 placeholder-gray-400"
                  placeholder="Enter Your Mobile Number"
                />
                {form.formState.errors.mobile && (
                  <p className="text-red-500 text-xs mt-2 font-medium">
                    {form.formState.errors.mobile.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  {...form.register('message')}
                  className="w-full px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 focus:bg-white transition-all text-gray-900 placeholder-gray-400 resize-none"
                  placeholder="Tell us what's on your mind — we'll get back to you shortly."
                />
                {form.formState.errors.message && (
                  <p className="text-red-500 text-xs mt-2 font-medium">
                    {form.formState.errors.message.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full bg-brand-700 hover:bg-brand-800 text-white py-4 rounded-xl font-bold shadow-md transition-all hover:-translate-y-0.5 disabled:opacity-60 text-lg"
              >
                {form.formState.isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              <p className="text-xs text-gray-500 text-center font-medium">
                Your information is highly secured and never shared.
              </p>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}