type DetailGridProps = {
  items: readonly { title: string; description: string }[];
};

export function DetailGrid({ items }: DetailGridProps) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="flex min-w-0 flex-col gap-1">
          <h3 className="text-base leading-6">{item.title}</h3>
          <p className="text-pretty text-muted">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
