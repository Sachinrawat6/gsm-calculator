import { useMemo } from 'react';
import useFormState from './useFormState.js';
import { calculateWeight } from '../utils/calculations.js';

const INITIAL = { unit: 'm', length: '', width: '', gsm: '' };

export default function useWeightCalculator() {
  const form = useFormState(INITIAL);
  const result = useMemo(() => calculateWeight(form.values), [form.values]);
  return { ...form, result };
}
