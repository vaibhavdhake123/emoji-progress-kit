import React from "react";
import { Text, View } from "react-native";
import { stars } from "emoji-progress-kit";

export const NativeProgress = ({ progress }: { progress: number }) => {
  return React.createElement(View, null,
    React.createElement(Text, null, stars({ percentage: progress, size: 5, showPercentage: true }))
  );
};