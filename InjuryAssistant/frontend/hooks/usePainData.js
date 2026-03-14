
import { useContext } from 'react';
import { PainContext } from './PainContext';

export const usePainData = () => {
  return useContext(PainContext);
};
