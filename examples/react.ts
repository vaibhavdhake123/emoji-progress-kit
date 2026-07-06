import React from "react";
import { hearts } from "emoji-progress-kit";

export const ProgressComponent = ({ progress }: { progress: number }) => {
  return React.createElement("div", { className: "progress-container" }, 
    React.createElement("span", null, hearts({ percentage: progress, size: 10, showPercentage: true }))
  );
};