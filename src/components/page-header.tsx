import { Palette } from "lucide-react";

export function PageHeader() {
  return (
    <header className="py-8 text-center">
      <div className="flex items-center justify-center gap-4">
        <Palette className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
          Moodify Palettes
        </h1>
      </div>
      <p className="mt-4 text-lg text-muted-foreground">
        Pick a mood, get a palette. Instantly.
      </p>
    </header>
  );
}
