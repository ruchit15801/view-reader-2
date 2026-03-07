declare namespace JSX {
  interface IntrinsicElements {
    "lottie-player": React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement>,
      HTMLElement
    > & {
      autoplay?: boolean;
      loop?: boolean | string;
      mode?: string;
      src?: string;
    };
  }
}

