/* eslint-disable max-lines-per-function */
/* eslint-disable react/react-in-jsx-scope */
import { Env } from '@env';
import { conf } from 'nanbis.config';
import { useColorScheme } from 'nativewind';
import { Linking } from 'react-native';

import { Item } from '@/components/settings/item';
import { ItemsContainer } from '@/components/settings/items-container';
import { LanguageItem } from '@/components/settings/language-item';
import { ThemeItem } from '@/components/settings/theme-item';
import {
  colors,
  FocusAwareStatusBar,
  ScrollView,
  Text,
  View,
} from '@/components/ui';
import { Rate, Share, Support, Website } from '@/components/ui/icons';
import { translate } from '@/lib';
import { showReview } from '@/lib/hooks/use-review';
import { useShare } from '@/lib/hooks/use-share';

export default function Settings() {
  const { colorScheme } = useColorScheme();
  const iconColor =
    colorScheme === 'dark' ? colors.neutral[400] : colors.neutral[500];
  return (
    <>
      <FocusAwareStatusBar />

      <ScrollView>
        <View className="flex-1 px-4 pt-16 ">
          <Text className="text-xl font-bold">
            {translate('settings.title')}
          </Text>
          <ItemsContainer title="settings.generale">
            <LanguageItem />
            <ThemeItem />
            <Item text="settings.notifications" value={conf.links.privacy} />
          </ItemsContainer>

          <ItemsContainer title="settings.about">
            <Item text="settings.app_name" value={Env.NAME} />
            <Item text="settings.version" value={Env.VERSION} />
          </ItemsContainer>

          <ItemsContainer title="settings.support_us">
            <Item
              text="settings.share"
              icon={<Share color={iconColor} />}
              onPress={async () => {
                await useShare();
              }}
            />
            <Item
              text="settings.rate"
              icon={<Rate color={iconColor} />}
              onPress={() => {
                showReview();
              }}
            />
            <Item
              text="settings.support"
              icon={<Support color={iconColor} />}
              onPress={() => {}}
            />
          </ItemsContainer>

          <ItemsContainer title={'settings.links'}>
            <Item
              text="settings.privacy"
              onPress={() => {
                Linking.openURL(conf.links.privacy);
              }}
            />
            <Item
              text="settings.terms"
              onPress={() => {
                Linking.openURL(conf.links.terms);
              }}
            />

            <Item
              text="settings.website"
              icon={<Website color={iconColor} />}
              onPress={() => {
                Linking.openURL(conf.links.website);
              }}
            />
          </ItemsContainer>
        </View>
      </ScrollView>
    </>
  );
}
