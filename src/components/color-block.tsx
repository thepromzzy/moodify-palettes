"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface ColorBlockProps {
  color: string;
}

// Simple luminance calculation to decide text color
const isLight = (hexColor: string): boolean => {
    const color = hexColor.substring(1); // remove #
    const rgb = parseInt(color, 16);   // convert rrggbb to decimal
    const r = (rgb >> 16) & 0xff;  // extract red
    const g = (rgb >>  8) & 0xff;  // extract green
    const b = (rgb >>  0) & 0xff;  // extract blue

    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b; // per WCAG

    return luma > 140; // threshold can be adjusted
};

export function ColorBlock({ color }: ColorBlockProps) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };
  
  const textColor = isLight(color) ? 'text-black' : 'text-white';
  const hoverBg = isLight(color) ? 'hover:bg-black/10' : 'hover:bg-white/20';

  return (
    <div
      className="relative group flex h-48 w-full flex-col items-center justify-center rounded-lg p-4 transition-all duration-300 md:h-64 lg:h-80"
      style={{ backgroundColor: color }}
    >
      <div className={`absolute bottom-4 flex items-center gap-2 rounded-full bg-black/10 px-4 py-2 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
        <p className={`font-mono text-lg font-medium uppercase ${textColor}`}>{color}</p>
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onCopy}
                    className={`h-8 w-8 ${textColor} ${hoverBg}`}
                >
                    {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                </Button>
            </TooltipTrigger>
            <TooltipContent>
                <p>{copied ? "Copied!" : "Copy hex code"}</p>
            </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
