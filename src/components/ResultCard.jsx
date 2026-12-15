export default function ResultCard({ value, unit }) {
  const empty = value === null;
  return (
    <div aria-live="polite" className="rounded-xl border border-brand-100 bg-brand-50 p-5">
      <p className="text-xs font-semibold text-brand-700">Result</p>
      {empty ? (
        <p className="mt-1 text-sm text-slate-500">Fill in all fields to see the result.</p>
      ) : (
        <>
          <p className="mt-1 text-4xl font-extrabold tracking-tight text-slate-900">
            {value} <span className="text-xl font-bold text-brand-700">{unit}</span>
          </p>
        </>
      )}
    </div>
  );
}
