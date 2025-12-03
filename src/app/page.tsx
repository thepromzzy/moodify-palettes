"use client";

import { useState, useEffect } from "react";
import { generatePalette, moods, type Mood } from "@/lib/colors";
import useLocalStorage from "@/hooks/use-local-storage";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Heart, RefreshCw, Trash2, Wind } from "lucide-react";
import { ColorBlock } from "@/components/color-block";
import { Separator } from "@/components/ui/separator";

type Palette = string[];

export default function Home() {
  const [mood, setMood] = useState<Mood>("Calm");
  const [currentPalette, setCurrentPalette] = useState<Palette>([]);
  const [favorites, setFavorites] = useLocalStorage<Palette[]>(
    "favorite-palettes",
    []
  );
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setCurrentPalette(generatePalette("Calm"));
  }, []);

  const handleGeneratePalette = (selectedMood: Mood) => {
    setMood(selectedMood);
    setCurrentPalette(generatePalette(selectedMood));
  };

  const handleRefreshPalette = () => {
    setCurrentPalette(generatePalette(mood));
  };

  const isFavorite = favorites.some(
    (fav) => JSON.stringify(fav) === JSON.stringify(currentPalette)
  );

  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(
        favorites.filter(
          (fav) => JSON.stringify(fav) !== JSON.stringify(currentPalette)
        )
      );
    } else {
      setFavorites((prev) => [...prev, currentPalette]);
    }
  };

  const deleteFavorite = (paletteToDelete: Palette) => {
    setFavorites(
      favorites.filter(
        (fav) => JSON.stringify(fav) !== JSON.stringify(paletteToDelete)
      )
    );
  };

  const viewFavorite = (paletteToView: Palette) => {
    setCurrentPalette(paletteToView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isClient) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary"></div>
          <p className="text-lg text-muted-foreground">Loading Palettes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <PageHeader />
      <main className="container mx-auto w-full max-w-7xl flex-1 px-4 py-8">
        <section className="sticky top-4 z-10 flex flex-col items-center gap-4 rounded-xl border bg-card/80 p-4 shadow-lg backdrop-blur-sm sm:flex-row">
          <div className="flex w-full flex-col items-start gap-2 sm:w-auto sm:flex-row sm:items-center">
            <label
              htmlFor="mood-select"
              className="flex shrink-0 items-center gap-2 text-md font-medium"
            >
              <Wind className="h-5 w-5 text-muted-foreground" />
              Mood
            </label>
            <Select
              onValueChange={(value: Mood) => handleGeneratePalette(value)}
              defaultValue={mood}
            >
              <SelectTrigger id="mood-select" className="w-full sm:w-[200px]">
                <SelectValue placeholder="Select a mood" />
              </SelectTrigger>
              <SelectContent>
                {moods.map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="ml-auto flex w-full justify-end gap-2 sm:w-auto">
            <Button variant="outline" onClick={handleRefreshPalette}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Regenerate
            </Button>
            <Button
              onClick={toggleFavorite}
              variant={isFavorite ? "secondary" : "default"}
            >
              <Heart
                className={`mr-2 h-4 w-4 transition-colors ${
                  isFavorite ? "fill-red-500 text-red-500" : ""
                }`}
              />
              {isFavorite ? "Saved" : "Save"}
            </Button>
          </div>
        </section>

        <section className="mt-8">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-5">
            {currentPalette.map((color, index) => (
              <ColorBlock key={`${color}-${index}`} color={color} />
            ))}
          </div>
        </section>

        {favorites.length > 0 && (
          <>
            <Separator className="my-12" />
            <section id="favorites" className="space-y-8">
              <h2 className="text-center text-3xl font-bold">
                Your Favorites
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {favorites.map((palette, idx) => (
                  <div
                    key={idx}
                    className="group relative flex flex-col space-y-3 rounded-lg border bg-card p-4 transition-shadow hover:shadow-lg"
                  >
                    <div
                      className="flex h-24 w-full cursor-pointer overflow-hidden rounded-md"
                      onClick={() => viewFavorite(palette)}
                    >
                      {palette.map((color, cIdx) => (
                        <div
                          key={cIdx}
                          style={{ backgroundColor: color }}
                          className="h-full w-full transform transition-transform duration-300 group-hover:scale-105"
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <div
                        className="flex -space-x-3"
                        onClick={() => viewFavorite(palette)}
                      >
                        {palette.map((color, cIdx) => (
                          <div
                            key={cIdx}
                            style={{ backgroundColor: color }}
                            className="h-8 w-8 rounded-full border-2 border-card"
                          />
                        ))}
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => deleteFavorite(palette)}
                        className="h-8 w-8 opacity-50 transition-opacity group-hover:opacity-100"
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                        <span className="sr-only">Delete palette</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
      <footer className="mt-auto py-6 text-center text-sm text-muted-foreground">
        <p>Designed and built for you.</p>
      </footer>
    </div>
  );
}
