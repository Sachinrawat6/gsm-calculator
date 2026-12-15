import { useMemo } from 'react';
import useFormState from './useFormState.js';
import { calculateGsm } from '../utils/calculations.js';

const INITIAL = { unit: 'm', length: '', width: '', weightUnit: 'g', weight: '' };

export default function useGsmCalculator() {
  const form = useFormState(INITIAL);
  const result = useMemo(() => calculateGsm(form.values), [form.values]);
  return { ...form, result };
}
