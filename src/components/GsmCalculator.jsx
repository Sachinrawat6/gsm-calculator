import InputField from './InputField.jsx';
import SelectField from './SelectField.jsx';
import ResultCard from './ResultCard.jsx';
import ResetButton from './ResetButton.jsx';
import useGsmCalculator from '../hooks/useGsmCalculator.js';
import { LENGTH_UNITS, WEIGHT_UNITS } from '../utils/units.js';
import { formatNumber } from '../utils/format.js';

export default function GsmCalculator() {
  const { values, handleChange, reset, result } = useGsmCalculator();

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
      <div className="grid grid-cols-2 gap-4">
        <SelectField
          label="Select weight unit"
          name="weightUnit"
          value={values.weightUnit}
          onChange={handleChange}
          options={WEIGHT_UNITS}
        />
        <InputField
          label="Enter weight"
          name="weight"
          value={values.weight}
          onChange={handleChange}
          placeholder="Enter weight"
        />
      </div>
      <ResultCard value={result ? formatNumber(result.gsm) : null} unit="GSM" />
      <ResetButton onClick={reset} />
    </div>
  );
}
