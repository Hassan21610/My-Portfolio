export function Footer() {
  return (
    <footer className="relative z-10 border-t border-wine/25 px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Built by Hassan Khan — AI SaaS Builder & Computer Science Student.</p>
        <div className="flex flex-wrap gap-4">
          <a className="transition hover:text-lime" href="https://github.com/Hassan21610" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="transition hover:text-lime" href="https://www.linkedin.com/in/hassan-khan-36b5a4318" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="transition hover:text-lime" href="mailto:hassann21610@gmail.com">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
