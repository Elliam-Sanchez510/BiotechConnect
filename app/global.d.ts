declare module "expo-linear-gradient" {
  import { ComponentType } from "react";
  import { ViewProps } from "react-native";

  export const LinearGradient: ComponentType<
    ViewProps & {
      colors: string[];
      start?: [number, number];
      end?: [number, number];
      locations?: number[];
    }
  >;
}
