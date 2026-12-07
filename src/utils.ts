export function getImageUrl(path:string): string {
    return new URL(`/assets/${path}`, import.meta.url).href;
}

export function countLabel(n: number, word: string): string {
    return `${n} ${word}${n > 1 ? "s" : ""}`;
}
