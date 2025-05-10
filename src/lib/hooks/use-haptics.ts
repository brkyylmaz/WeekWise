import * as Haptics from 'expo-haptics';

export const haptic = (type?: Haptics.ImpactFeedbackStyle) => {
  return Haptics.impactAsync(type || Haptics.ImpactFeedbackStyle.Light);
};
