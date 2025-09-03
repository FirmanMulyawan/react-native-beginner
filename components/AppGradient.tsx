import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import Content from "./Content";

type GradientColors = [string, string, ...string[]];

const AppGradient = ({
  children,
  colors,
}: {
  children: any;
  colors: GradientColors;
}) => {
  return (
    <LinearGradient colors={colors} style={{ flex: 1 }}>
      <Content>{children}</Content>
    </LinearGradient>
  );
};

export default AppGradient;
