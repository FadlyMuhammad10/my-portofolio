export function TechTags({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-sm border border-outline bg-surface-raised px-2 py-1 font-mono text-xs leading-4">{item}</li>
      ))}
    </ul>
  );
}
