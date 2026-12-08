import Link from "next/link";

export default function GuestBoardHint() {
  return (
    <div className="rounded-xl bg-muted px-3 py-2.5 text-sm text-muted-foreground">
      Im Gast-Modus gibt es nur ein Board. Für weitere Boards ist eine
      Registrierung nötig.
      <Link
        href="/Register"
        className="mt-1.5 block font-medium text-primary hover:underline"
      >
        Jetzt registrieren
      </Link>
    </div>
  );
}
