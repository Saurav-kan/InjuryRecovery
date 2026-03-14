
import React, { createContext, useState } from 'react';

export const PainContext = createContext();

export const PainProvider = ({ children }) => {
  const [injuryReport, setInjuryReport] = useState({
    bodyPart: null,
    zone: null,
    painLevel: 5,
    painTypes: [],
    painDuration: null,
    painFrequency: null,
    motionPainLevel: 0,
    notes: '',
    otherSymptoms: [],
  });

  const updateInjuryReport = (data) => {
    setInjuryReport(prev => ({ ...prev, ...data }));
  };

  return (
    <PainContext.Provider value={{ injuryReport, updateInjuryReport }}>
      {children}
    </PainContext.Provider>
  );
};
