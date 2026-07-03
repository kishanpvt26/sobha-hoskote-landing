'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LeadForm from './LeadForm';
import { X } from 'lucide-react';
import { usePopup } from './PopupContext';

export default function Popup() {
  const { isOpen, closePopup, popupTitle, popupType, openPopup, hasUserClosed } = usePopup();

  useEffect(() => {
    if (hasUserClosed) return;
    
    // Show popup on page load after 1 second
    const initialTimer = setTimeout(() => {
      if (!hasUserClosed) openPopup();
    }, 1000);

    // Show popup every 30 seconds
    const intervalTimer = setInterval(() => {
      if (!hasUserClosed) openPopup();
    }, 30000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, [openPopup, hasUserClosed]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closePopup}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-md relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closePopup}
              className="absolute -top-10 right-0 text-white/80 hover:text-white transition-colors z-10 p-2"
            >
              <X size={32} />
            </button>
            <LeadForm
              title={popupTitle}
              buttonText="Submit"
              type={popupType as any}
              showAllFields={false}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
