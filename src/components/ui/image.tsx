import { cssInterop } from 'nativewind';
import * as React from 'react';
import FastImage from 'react-native-fast-image';

export type ImgProps = React.ComponentProps<typeof FastImage> & {
  className?: string;
};

cssInterop(FastImage, { className: 'style' });

export const Image = ({
  style,
  className,

  ...props
}: ImgProps) => {
  return <FastImage className={className} style={style} {...props} />;
};

export const preloadImages = (sources: string[]) => {
  FastImage.preload(sources.map((source) => ({ uri: source })));
};
