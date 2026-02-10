export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-sand/90 py-10">
      <div className="container-max flex flex-col gap-6 px-6 text-sm text-ink/70 md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
            Giakaa Studio
          </p>
          <p>Interior design for hospitality, workplace, and retail brands.</p>
        </div>
        <div className="flex items-center gap-6">
          <span>hello@giakaa.studio</span>
          <span>+1 312 555 0193</span>
        </div>
      </div>
    </footer>
  );
}
