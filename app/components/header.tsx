import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-stone-200 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-xl font-medium text-foreground tracking-tight">
          Gutenberg
        </Link>
        <Link
          href="/signup"
          className="rounded-full bg-brown px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brown-light"
        >
          Sign up
        </Link>
      </nav>
    </header>
  );
}
