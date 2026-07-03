'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface PopupContextType {
  isOpen: boolean;
  openPopup: (title?: string, type?: string) => void;
  closePopup: () => void;
  popupTitle: string;
  popupType: string;
  hasUserClosed: boolean;
};

const PopupContext = createContext<PopupContextType | undefined>(undefined);

export function PopupProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [popupTitle, setPopupTitle] = useState('Get Exclusive Price');
  const [popupType, setPopupType] = useState('lead');
  const [hasUserClosed, setHasUserClosed] = useState(false);

  const openPopup = (title: string = 'Get Exclusive Price', type: string = 'lead') => {
    setPopupTitle(title);
    setPopupType(type);
    setIsOpen(true);
  };

  const closePopup = () => {
    setIsOpen(false);
    setHasUserClosed(true);
  };

  return (
    <PopupContext.Provider value={{ isOpen, openPopup, closePopup, popupTitle, popupType, hasUserClosed }}>
      {children}
    </PopupContext.Provider>
  );
}

export function usePopup() {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error('usePopup must be used within PopupProvider');
  }
  return context;
}
