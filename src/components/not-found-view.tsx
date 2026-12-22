import Link from "next/link";

export function NotFoundView() {
  return (
    <main className="container-page flex min-h-[80vh] flex-1 flex-col justify-center py-20 break-words">
      <p className="reveal font-heading text-[clamp(6rem,22vw,16rem)] leading-[0.85] font-extrabold tracking-tighter text-primary">
        404
      </p>
      <div className="reveal mt-10 min-w-0 self-start rounded-[2rem] border bg-card/70 p-6 backdrop-blur-md sm:p-8">
        <h1 className="text-2xl font-extrabold sm:text-3xl">Page not found</h1>
        <p className="mt-2 text-muted-foreground">This page does not exist or has moved.</p>
        <Link
          href="/"
          className="mt-5 inline-flex h-11 items-center rounded-full bg-primary px-6 font-bold text-primary-foreground hover:bg-primary/90"
        >
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
