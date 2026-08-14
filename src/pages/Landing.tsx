import { Link } from 'react-router-dom';
import Header from '../components/Header';
export default function Landing() {
  return (
    <div>
      <Header
        title="Microprocessor Architecture"
        subtitle="The silicon engine powering every calculation in modern computing"
        badge="Invention Overview"
      />
      <div className="container pb-5">
        <div className="row mb-5 align-items-center">
          <div className="col-lg-8">
            <h2 className="fw-bold text-dark mb-3">The "Brain" of Modern Computing</h2>
            <p className="text-secondary leading-relaxed">
              The Central Processing Unit (CPU) or microprocessor is a complex integrated circuit
              capable of executing sequences of stored instructions. By cycling through millions or
              billions of clock pulses every second, it fetches instructions from memory, decodes
              their intent, and orchestrates arithmetic and logical operations.
            </p>
            <div className="col-lg-4 mt-4 mt-lg-0 text-center">
              <div className="p-4 bg-white rounded shadow-sm border border-light">
                <span className="display-4">🔲</span>
                <h5 className="fw-bold mt-2">Silicon Die</h5>
                <p className="text-muted small mb-0">
                  Billions of nanoscale MOSFET transistors etched onto crystalline silicon.
                </p>
              </div>
            </div>
            <div className="d-flex gap-2 mt-3">
              <Link to="/background" className="btn btn-primary px-3 fw-semibold">
                Explore History &rarr;
              </Link>
              <Link to="/usages" className="btn btn-outline-secondary px-3 fw-semibold">
                Try Moore's Law Calculator
              </Link>
            </div>
          </div>
        </div>
        <h3 className="fw-bold text-dark mb-3">Core Architectural Units</h3>
        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 p-3 shadow-sm border-0 bg-white">
              <div className="fs-3 mb-2">⚡</div>
              <h5 className="fw-bold text-dark">ALU</h5>
              <p className="text-muted small mb-0">
                <strong>Arithmetic Logic Unit:</strong> Performs raw mathematical calculations (addition, subtraction) and logical evaluations (AND, OR, NOT).
              </p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 p-3 shadow-sm border-0 bg-white">
              <div className="fs-3 mb-2">🎯</div>
              <h5 className="fw-bold text-dark">Control Unit</h5>
              <p className="text-muted small mb-0">
                <strong>CU:</strong> Directs sequential flow by fetching instructions from memory, decoding opcodes, and issuing micro-operation signals.
              </p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 p-3 shadow-sm border-0 bg-white">
              <div className="fs-3 mb-2">🗄️</div>
              <h5 className="fw-bold text-dark">Registers</h5>
              <p className="text-muted small mb-0">
                <strong>Fastest Storage:</strong> High-speed internal memory cells that hold operands, memory pointers, and flags during immediate execution.
              </p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 p-3 shadow-sm border-0 bg-white">
              <div className="fs-3 mb-2">🚀</div>
              <h5 className="fw-bold text-dark">L1 / L2 / L3 Cache</h5>
              <p className="text-muted small mb-0">
                <strong>SRAM Hierarchy:</strong> Ultra-low latency memory right next to the execution cores to reduce memory bottlenecks to system RAM.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}