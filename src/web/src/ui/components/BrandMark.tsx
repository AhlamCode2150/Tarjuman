export function BrandMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      <rect className="brand__tile" x="2" y="2" width="76" height="76" rx="21" />
      <path
        className="brand__stream brand__them"
        d="M12 49c9 0 10-15 19-19 10-4 9 23 18 21 8-2 9-16 19-21"
      />
      <path
        className="brand__stream brand__you"
        d="M12 31c10 0 10 15 19 19 10 4 10-23 19-21 8 2 9 16 19 20"
      />
    </svg>
  );
}
