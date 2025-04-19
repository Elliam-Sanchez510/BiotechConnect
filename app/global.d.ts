declare module "react-native-pdf" {
  import { Component } from "react";
  import { StyleProp, ViewStyle } from "react-native";

  interface PdfProps {
    source: { uri: string } | { uri: string; cache?: boolean } | number;
    page?: number;
    scale?: number;
    horizontal?: boolean;
    spacing?: number;
    password?: string;
    style?: StyleProp<ViewStyle>;
    onLoadComplete?: (numberOfPages: number, filePath: string) => void;
    onPageChanged?: (page: number, numberOfPages: number) => void;
    onError?: (error: any) => void;
    onPressLink?: (uri: string) => void;
  }

  export default class Pdf extends Component<PdfProps> {}
}
