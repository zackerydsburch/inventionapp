import Header from '../components/Header';
import Milestone from '../components/Milestone';
import type { MilestoneProps } from '../types/index';
const cpuMilestones: MilestoneProps[] = [
  {
    id: 1,
    year: 1971,
    chipName: 'Intel 4004',
    manufacturer: 'Intel',
    transistorCount: '2,300',
    processNode: '10 µm (10,000 nm)',
    description: 'The world\'s first commercially produced single-chip microprocessor. Designed initially for a Busicom calculator, it sparked the personal computing revolution.'
  },
  {
    id: 2,
    year: 1978,
    chipName: 'Intel 8086',
    manufacturer: 'Intel',
    transistorCount: '29,000',
    processNode: '3.2 µm (3,200 nm)',
    description: 'A 16-bit processor that gave birth to the x86 instruction set architecture, which remains the dominant architecture for personal computers and data centers today.'
  },
  {
    id: 3,
    year: 1985,
    chipName: 'ARM1 (Acorn RISC Machine)',
    manufacturer: 'Acorn Computers',
    transistorCount: '25,000',
    processNode: '3 µm (3,000 nm)',
    description: 'The first implementation of the ARM RISC architecture, prioritizing power efficiency. Its lineage now powers modern smartphones, tablets, and Apple Silicon.'
  },
  {
    id: 4,
    year: 1993,
    chipName: 'Intel Pentium',
    manufacturer: 'Intel',
    transistorCount: '3,100,000',
    processNode: '800 nm',
    description: 'Introduced superscalar execution to consumer PCs, allowing the CPU to execute multiple instructions per clock cycle and accelerating consumer multimedia.'
  },
  {
    id: 5,
    year: 2005,
    chipName: 'Athlon 64 X2',
    manufacturer: 'AMD',
    transistorCount: '233,000,000',
    processNode: '90 nm',
    description: 'The first native dual-core desktop CPU series. Marked the industry shift away from pushing clock speeds to scaling multi-core parallel processing.'
  },
  {
    id: 6,
    year: 2024,
    chipName: 'Apple M4 / Modern x86',
    manufacturer: 'Apple / TSMC / Intel',
    transistorCount: '28,000,000,000+',
    processNode: '3 nm',
    description: 'Modern monolithic and chiplet dies incorporating billions of transistors, specialized neural engines (NPUs), and dedicated hardware decoders on a single die.'
  }
];
export default function Background() {
  return (
    <div>
      <Header 
        title="History & Architectural Milestones" 
        subtitle="The evolutionary timeline from 2,300 to over 28 billion transistors" 
        badge="Evolution"
      />
      <div className="container pb-5">
        <div className="row">
          {cpuMilestones.map((item) => (
            <Milestone 
              key={item.id}
              id={item.id}
              year={item.year}
              chipName={item.chipName}
              manufacturer={item.manufacturer}
              transistorCount={item.transistorCount}
              processNode={item.processNode}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}