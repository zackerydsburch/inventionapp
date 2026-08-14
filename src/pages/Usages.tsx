import Header from '../components/Header';
import MooresLawCalculator from '../components/MooresLawCalculator';
export default function Usages() {
  return (
    <div>
      <Header 
        title="Modern Usages & Moore's Law" 
        subtitle="Everyday computing applications and exponential transistor growth" 
        badge="Applications"
      />
      <div className="container pb-5">
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="card h-100 p-3 shadow-sm border-0">
              <h5 className="fw-bold text-dark">💻 Personal Computing</h5>
              <p className="text-muted small mb-0">
                Powers desktop operating systems, multithreaded productivity software, 
                high-fidelity 3D graphics rendering, and everyday web browsing.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 p-3 shadow-sm border-0">
              <h5 className="fw-bold text-dark">☁️ Cloud & Supercomputers</h5>
              <p className="text-muted small mb-0">
                Massive server racks with 64+ core CPUs handle distributed workloads, 
                global databases, weather simulation, and scientific computations.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 p-3 shadow-sm border-0">
              <h5 className="fw-bold text-dark">🚗 Embedded & IoT Systems</h5>
              <p className="text-muted small mb-0">
                Low-power microcontrollers and SoC microprocessors manage automotive 
                engine control units (ECUs), smart home devices, and medical monitors.
              </p>
            </div>
          </div>
        </div>
        <MooresLawCalculator />
      </div>
    </div>
  );
}