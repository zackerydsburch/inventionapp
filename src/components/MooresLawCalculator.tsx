import { useState } from 'react';
import type { CalculationResult } from '../types/index';
function calculateMooresLaw(
  startYear: number,
  targetYear: number,
  initialTransistors: number
): CalculationResult {
  const yearDifference = targetYear - startYear;
  const doublingPeriods = yearDifference / 2;
  const growthFactor = Math.pow(2, doublingPeriods);
  const estimatedTransistors = initialTransistors * growthFactor;
  return {
    startYear,
    targetYear,
    initialTransistors,
    estimatedTransistors: Math.round(estimatedTransistors),
    growthFactor: Math.round(growthFactor),
  };
}
export default function MooresLawCalculator() {
  const [startYear, setStartYear] = useState<number>(1971);
  const [targetYear, setTargetYear] = useState<number>(2026);
  const [initialCount, setInitialCount] = useState<number>(2300);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const handleCalculate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (targetYear < startYear) {
      alert('Target Year must be greater than or equal to Start Year');
      return;
    }
    const output: CalculationResult = calculateMooresLaw(
      startYear,
      targetYear,
      initialCount
    );
    setResult(output);
  };
  return (
    <div className="card shadow border-0 bg-white p-4">
      <h3 className="h4 fw-bold text-dark mb-3">
        📈 Moore's Law Density Predictor
      </h3>
      <p className="text-secondary small mb-4">
        Formulated by Intel co-founder Gordon Moore in 1965, Moore's Law observes that 
        the number of transistors on a microchip doubles roughly every two years.
      </p>
      <form onSubmit={handleCalculate} className="row g-3">
        <div className="col-md-4">
          <label className="form-label fw-semibold">Baseline Start Year</label>
          <input
            type="number"
            className="form-control"
            value={startYear}
            onChange={(e) => setStartYear(Number(e.target.value))}
            min={1970}
            max={2030}
            required
          />
          <div className="form-text">e.g., 1971 (Intel 4004 launch)</div>
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold">Initial Transistor Count</label>
          <input
            type="number"
            className="form-control"
            value={initialCount}
            onChange={(e) => setInitialCount(Number(e.target.value))}
            min={1}
            required
          />
          <div className="form-text">e.g., 2,300 transistors</div>
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold">Target Projection Year</label>
          <input
            type="number"
            className="form-control"
            value={targetYear}
            onChange={(e) => setTargetYear(Number(e.target.value))}
            min={startYear}
            max={2040}
            required
          />
          <div className="form-text">Target year to calculate</div>
        </div>
        <div className="col-12 mt-3">
          <button type="submit" className="btn btn-primary px-4 fw-semibold">
            Calculate Scaling
          </button>
        </div>
      </form>
      {result && (
        <div className="mt-4 p-3 bg-light rounded border border-primary">
          <h5 className="fw-bold text-primary mb-2">Theoretical Scaling Result</h5>
          <div className="row text-center mt-3">
            <div className="col-md-4 mb-2">
              <span className="text-muted d-block small">Timespan</span>
              <span className="fs-5 fw-bold text-dark">
                {result.targetYear - result.startYear} Years
              </span>
            </div>
            <div className="col-md-4 mb-2">
              <span className="text-muted d-block small">Density Multiplier</span>
              <span className="fs-5 fw-bold text-dark">
                {result.growthFactor.toLocaleString()}x
              </span>
            </div>
            <div className="col-md-4 mb-2">
              <span className="text-muted d-block small">Projected Transistors</span>
              <span className="fs-5 fw-bold text-success">
                {result.estimatedTransistors.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}