
export interface ProgressOptions {
    percentage: number;
    size?: number;
    completedEmoji?: string;
    remainingEmoji?: string;
    rounded?: boolean;
    showPercentage?: boolean;
    prefix?: string;
    suffix?: string;
    spacing?: boolean;
    reverse?: boolean;
    rtl?: boolean;
    customFormatter?: (percent: number) => string;
}

export interface ThemeOptions {
    completedEmoji: string;
    remainingEmoji: string;
}

export interface AnimationOptions {
    frames: string[];
    interval: number;
}

export interface PresetOptions extends Omit<ProgressOptions, "completedEmoji" | "remainingEmoji"> { }