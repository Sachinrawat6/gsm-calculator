import InputField from './InputField.jsx';
import SelectField from './SelectField.jsx';
import ResultCard from './ResultCard.jsx';
import ResetButton from './ResetButton.jsx';
import useWeightCalculator from '../hooks/useWeightCalculator.js';
import { LENGTH_UNITS } from '../utils/units.js';
import { formatNumber } from '../utils/format.js';

export default function WeightCalculator() {
  const { values, handleChange, reset, result } = useWeightCalculator();

  return (
    <div className="space-y-4">
      <SelectField
        label="Select unit"
        name="unit"
        value={values.unit}
        onChange={handleChange}
        options={LENGTH_UNITS}
      />
      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="Length"
          name="length"
          value={values.length}
          onChange={handleChange}
          placeholder="Enter length"
        />
        <InputField
          label="Width"
          name="width"
          value={values.width}
          onChange={handleChange}
          placeholder="Enter width"
        />
      </div>
      <InputField
        label="Enter GSM"
        name="gsm"
        value={values.gsm}
        onChange={handleChange}
        placeholder="Enter GSM"
      />
      <ResultCard value={result ? formatNumber(result.grams) : null} unit="g" />
      <ResetButton onClick={reset} />
    </div>
  );
}
