import type { HeaderProps } from '../types/index';
export default function Header({ title, subtitle, badge }: HeaderProps) {
  return (
    <header className="bg-dark text-light py-4 mb-4 border-bottom border-secondary shadow-sm">
      <div className="container">
        {badge && (
          <div className="mb-2">
            <span className="badge bg-primary text-uppercase tracking-wider px-3 py-2">
              {badge}
            </span>
          </div>
        )}
        <h1 className="h2 mb-1 fw-bold">{title}</h1>
        <p className="text-secondary mb-0">{subtitle}</p>
      </div>
    </header>
  );
}