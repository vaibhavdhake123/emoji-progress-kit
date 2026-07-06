import type {AnimationOptions} from "../types";

export function spinner(): AnimationOptions {
    return {
        frames: ["🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗", "🕘", "十", "🕚", "🕛"],
        interval: 80,
    };
}
