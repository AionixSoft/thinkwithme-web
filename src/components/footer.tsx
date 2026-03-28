export default function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-sm font-semibold tracking-tight">
            Think<span className="text-accent">With</span>Me
          </span>
          <p className="text-xs text-muted mt-1">
            AI-powered voice assistant for Windows.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm text-muted">
          <a href="#features" className="hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#pricing" className="hover:text-foreground transition-colors">
            Pricing
          </a>
          <a href="#changelog" className="hover:text-foreground transition-colors">
            Changelog
          </a>
          <a href="#tutorials" className="hover:text-foreground transition-colors">
            Tutorials
          </a>
        </div>

        <p className="text-xs text-muted">
          &copy; {new Date().getFullYear()} ThinkWithMe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
