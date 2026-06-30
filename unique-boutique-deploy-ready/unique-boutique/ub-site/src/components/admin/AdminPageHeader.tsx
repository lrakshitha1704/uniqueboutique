export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="bg-white border-b border-charcoal/10 px-8 py-5 flex items-center justify-between sticky top-0 z-20">
      <div>
        <h1 className="font-display text-xl text-charcoal">{title}</h1>
        {description && <p className="text-xs text-charcoal/45 mt-0.5">{description}</p>}
      </div>
      {actions}
    </div>
  );
}
