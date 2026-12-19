import Link from "next/link";
import { locales } from "@/i18n/config";

// The 404 page cannot know the visitor's language (not-found files get no params), so it says the same thing in all three.
const messages = {
  en: {
    lang: "en",
    title: "Page not found",
    text: "This page does not exist or has moved.",
    home: "Go to the home page",
  },
  si: { lang: "si", title: "පිටුව සොයාගත නොහැක", text: "මෙම පිටුව නොමැත, නැතහොත් ස්ථානය වෙනස් වී ඇත.", home: "මුල් පිටුවට යන්න" },
  ta: {
    lang: "ta",
    title: "பக்கம் கிடைக்கவில்லை",
    text: "இந்தப் பக்கம் இல்லை, அல்லது இடம் மாறியுள்ளது.",
    home: "முகப்புப் பக்கத்திற்குச் செல்லுங்கள்",
  },
} as const;

export function NotFoundView() {
  return (
    <main className="container-page flex min-h-[80vh] flex-1 flex-col justify-center py-20 break-words">
      <p className="reveal font-heading text-[clamp(6rem,22vw,16rem)] leading-[0.85] font-extrabold tracking-tighter text-primary">
        404
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {locales.map((l) => {
          const m = messages[l];
          return (
            <div
              key={l}
              lang={m.lang}
              className="reveal min-w-0 rounded-[2rem] border bg-card/70 p-6 backdrop-blur-md sm:p-8"
            >
              <h1 className="text-2xl font-extrabold sm:text-3xl">{m.title}</h1>
              <p className="mt-2 text-muted-foreground">{m.text}</p>
              <Link
                href={`/${m.lang}`}
                className="mt-5 inline-flex h-11 items-center rounded-full bg-primary px-6 font-bold text-primary-foreground hover:bg-primary/90"
              >
                {m.home}
              </Link>
            </div>
          );
        })}
      </div>
    </main>
  );
}
