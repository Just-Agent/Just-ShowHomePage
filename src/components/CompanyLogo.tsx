interface CompanyLogoProps {
  name: string;
  logoUrl: string;
  className?: string;
}

export function CompanyLogo({ name, logoUrl, className = '' }: CompanyLogoProps) {
  return (
    <span className={`inline-flex h-12 w-20 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white p-2 shadow-sm ${className}`}>
      <img src={logoUrl} alt={`${name} official logo`} className="max-h-full max-w-full object-contain" loading="lazy" />
    </span>
  );
}
