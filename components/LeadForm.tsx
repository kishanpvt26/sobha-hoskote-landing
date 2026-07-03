'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leadSchema } from '@/lib/validations';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { usePopup } from './PopupContext';

export default function LeadForm({
  title = 'Get Exclusive Price',
  buttonText = 'Get Exclusive Price',
  type = 'lead',
  showAllFields = true,
}: {
  title?: string;
  buttonText?: string;
  type?: 'lead' | 'book-visit' | 'download-brochure' | 'download-floorplan';
  showAllFields?: boolean;
}) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { closePopup } = usePopup();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(leadSchema),
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);

    // Create query params with lead data
    const params = new URLSearchParams({
      name: data.name,
      phone: data.phone,
      email: data.email || '',
      budget: data.budget || '',
      configuration: data.configuration || '',
      timeline: data.buyingTimeline || '',
    });

    closePopup();
    
    // Redirect to thank you page with all data
    router.push(`/thank-you?${params.toString()}`);
    
    setIsSubmitting(false);
  };

  return (
    <div className="relative">
      
      <div className="glassmorphism rounded-3xl p-6 md:p-8">
        <h3 className="text-2xl font-serif font-bold mb-6 text-gold-gradient">{title}</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              {...register('name')}
              type="text"
              placeholder="Your Name"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-gold transition-all"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{(errors.name as any).message}</p>
            )}
          </div>
          
          <div>
            <input
              {...register('phone')}
              type="tel"
              placeholder="Phone Number"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-gold transition-all"
            />
            {errors.phone && (
              <p className="text-red-400 text-sm mt-1">{(errors.phone as any).message}</p>
            )}
          </div>

          {showAllFields && (
            <>
              <div>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="Email (Optional)"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-gold transition-all"
                />
              </div>
              
              <div>
                <select
                  {...register('budget')}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-gold transition-all"
                >
                  <option value="">Select Budget</option>
                  <option value="1.5-2Cr">₹1.5 - 2 Cr</option>
                  <option value="2-3Cr">₹2 - 3 Cr</option>
                  <option value="3-4Cr">₹3 - 4 Cr</option>
                  <option value="4+Cr">₹4 Cr+</option>
                </select>
              </div>
            </>
          )}

          {!showAllFields && (
            <div>
              <select
                {...register('budget')}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-gold transition-all"
              >
                <option value="">Select Budget</option>
                <option value="1.5-2Cr">₹1.5 - 2 Cr</option>
                <option value="2-3Cr">₹2 - 3 Cr</option>
                <option value="3-4Cr">₹3 - 4 Cr</option>
                <option value="4+Cr">₹4 Cr+</option>
              </select>
            </div>
          )}
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full gold-gradient text-black font-semibold py-4 rounded-xl hover:shadow-gold transition-all disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Processing...
              </>
            ) : (
              buttonText
            )}
          </button>
          
          <div className="flex items-center gap-3 pt-4 text-sm text-white/60">
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              100% Secure
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              No Spam
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
