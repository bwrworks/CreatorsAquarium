"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";

interface QuoteModalContextType {
  isOpen: boolean;
  modalKey: number;
  selectedService: string;
  selectedTankType: string;
  selectedTankSize: string;
  openQuoteModal: (service?: string, tankTypeOrSize?: string, tankSize?: string) => void;
  closeQuoteModal: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextType | undefined>(undefined);

const KNOWN_SIZES = new Set(["1 FT", "2 FT", "3 FT", "4 FT", "5 FT", "6 FT", "CUSTOM"]);

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const [selectedService, setSelectedService] = useState("AQUARIUM MAINTENANCE");
  const [selectedTankType, setSelectedTankType] = useState("Freshwater");
  const [selectedTankSize, setSelectedTankSize] = useState("3 FT");

  const openQuoteModal = useCallback(
    (service?: string, tankTypeOrSize?: string, explicitTankSize?: string) => {
      if (service) {
        setSelectedService(service);
      } else {
        setSelectedService("NEW SETUP");
      }

      if (tankTypeOrSize) {
        if (KNOWN_SIZES.has(tankTypeOrSize.toUpperCase())) {
          setSelectedTankSize(tankTypeOrSize.toUpperCase());
        } else {
          setSelectedTankType(tankTypeOrSize);
        }
      }

      if (explicitTankSize) {
        setSelectedTankSize(explicitTankSize.toUpperCase());
      }

      setModalKey((prev) => prev + 1);
      setIsOpen(true);
    },
    []
  );

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <QuoteModalContext.Provider
      value={{
        isOpen,
        modalKey,
        selectedService,
        selectedTankType,
        selectedTankSize,
        openQuoteModal,
        closeQuoteModal,
      }}
    >
      {children}
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  const context = useContext(QuoteModalContext);
  if (!context) {
    throw new Error("useQuoteModal must be used within a QuoteModalProvider");
  }
  return context;
}
