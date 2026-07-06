export function validateEmoji(emoji: string): boolean {
    if (!emoji) return false;
    const regex = /\p{Emoji}/u;
    return regex.test(emoji);
}
