// Helper to convert HSL to Hex
function hslToHex(h: number, s: number, l: number): string {
    s /= 100;
    l /= 100;
    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) =>
        l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
    const toHex = (n: number) => Math.round(n * 255).toString(16).padStart(2, '0');
    return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateCalmPalette = (): string[] => {
    const baseHue = random(190, 260);
    const saturation = random(25, 55);
    const palette: string[] = [];
    for (let i = 0; i < 5; i++) {
        const lightness = 95 - i * 15;
        palette.push(hslToHex(baseHue + i * 5, saturation, lightness));
    }
    return palette;
};

const generateEnergeticPalette = (): string[] => {
    const baseHue = random(0, 360);
    const palette: string[] = [];
    const saturation = random(80, 100);
    const lightness = random(55, 65);
    
    // Split-complementary inspired
    palette.push(hslToHex(baseHue, saturation, lightness));
    palette.push(hslToHex((baseHue + 150) % 360, saturation, lightness));
    palette.push(hslToHex((baseHue + 210) % 360, saturation, lightness));
    palette.push(hslToHex(baseHue, saturation - 20, lightness + 15));
    palette.push(hslToHex((baseHue + 180) % 360, saturation, lightness - 20));
    
    return palette;
};

const generateDarkPalette = (): string[] => {
    const baseHue = random(0, 360);
    const saturation = random(10, 30);
    const palette: string[] = [];
    for (let i = 0; i < 5; i++) {
        const lightness = 40 - i * 7;
        palette.push(hslToHex(baseHue, saturation, lightness));
    }
    return palette;
};

const generatePlayfulPalette = (): string[] => {
    const palette: string[] = [];
    const saturation = random(70, 90);
    const lightness = random(65, 80);
    let hue = random(0, 360);
    for (let i = 0; i < 5; i++) {
        palette.push(hslToHex(hue, saturation, lightness));
        hue = (hue + random(60, 100)) % 360;
    }
    return palette;
};

const generateMinimalistPalette = (): string[] => {
    const accentHue = random(0, 360);
    const accentSaturation = random(20, 50);
    const accentLightness = random(70, 80);
    
    const palette = [
        hslToHex(0, 0, 98), // Almost white
        hslToHex(0, 0, 88), // Light gray
        hslToHex(accentHue, accentSaturation, accentLightness), // Accent
        hslToHex(0, 0, 40), // Medium-dark gray
        hslToHex(0, 0, 15), // Dark gray
    ];
    return palette.sort((a,b) => {
        const lumaA = parseInt(a.substring(1), 16);
        const lumaB = parseInt(b.substring(1), 16);
        return lumaB - lumaA;
    });
};

export type Mood = 'Calm' | 'Energetic' | 'Dark' | 'Playful' | 'Minimalist';

export const moods: Mood[] = ['Calm', 'Energetic', 'Dark', 'Playful', 'Minimalist'];

export function generatePalette(mood: Mood): string[] {
    switch (mood) {
        case 'Calm':
            return generateCalmPalette();
        case 'Energetic':
            return generateEnergeticPalette();
        case 'Dark':
            return generateDarkPalette();
        case 'Playful':
            return generatePlayfulPalette();
        case 'Minimalist':
            return generateMinimalistPalette();
        default:
            return generateCalmPalette();
    }
}
