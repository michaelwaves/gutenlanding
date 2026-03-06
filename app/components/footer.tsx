import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <p className="text-sm text-stone-400">
          &copy; {new Date().getFullYear()} Gutenberg PBC
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="/privacy"
            className="text-sm text-stone-400 transition-colors hover:text-brown"
          >
            Privacy Policy
          </Link>
          <a
            href="https://x.com/gutenbergpbc"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-stone-400 transition-colors hover:text-brown"
          >
            X / Twitter
          </a>
          <a
            href="https://www.linkedin.com/company/gutenbergpbc"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-stone-400 transition-colors hover:text-brown"
          >
            LinkedIn
          </a>
          <a
            href="mailto:michael@gutenberg.ai"
            className="text-sm text-stone-400 transition-colors hover:text-brown"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
