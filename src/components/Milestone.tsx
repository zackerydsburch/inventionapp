import type { MilestoneProps } from '../types/index';
export default function Milestone({
  year,
  chipName,
  manufacturer,
  transistorCount,
  processNode,
  description,
}: MilestoneProps) {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm border-0 bg-white">
        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
          <span className="badge bg-primary fs-6">{year}</span>
          <span className="text-secondary small">{manufacturer}</span>
        </div>
        <div className="card-body">
          <h5 className="card-title fw-bold text-dark mb-2">{chipName}</h5>
          <div className="mb-3">
            <span className="badge bg-light text-dark border me-2">
              🔬 {processNode}
            </span>
            <span className="badge bg-light text-dark border">
              ⚡ {transistorCount} transistors
            </span>
          </div>
          <p className="card-text text-muted small">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}