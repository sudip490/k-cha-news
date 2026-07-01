import { Ionicons } from '@expo/vector-icons';
import { Tabs, usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { LangToggle } from '@/components/LangToggle';
import { TabBar } from '@/components/TabBar';
import { useLanguage } from '@/i18n/LanguageContext';
import { useTheme } from '@/theme/ThemeContext';

type IoniconName = keyof typeof Ionicons.glyphMap;

function HeaderTitle({ text }: { text: string }) {
  const theme = useTheme();
  return (
    <AppText
      weight="heavy"
      style={{ fontSize: 20, color: theme.colors.text, letterSpacing: -0.3 }}
    >
      {text}
    </AppText>
  );
}

/**
 * Search + Settings + language live in the top bar (not the bottom tab bar).
 * The search/settings buttons toggle: tapping again (while on that screen)
 * closes it and returns to the previous tab. The icon turns into a ✕ to show
 * it will close.
 */
function HeaderActions() {
  const theme = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  const toggle = (path: '/search' | '/settings') => {
    if (pathname === path) {
      if (router.canGoBack()) router.back();
      else router.navigate('/');
    } else {
      router.navigate(path);
    }
  };

  const onSearch = pathname === '/search';
  const onSettings = pathname === '/settings';

  return (
    <View style={styles.headerActions}>
      <Pressable
        onPress={() => toggle('/search')}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={onSearch ? 'Close search' : 'Search'}
      >
        <Ionicons
          name={onSearch ? 'close' : 'search'}
          size={22}
          color={onSearch ? theme.colors.brand : theme.colors.text}
        />
      </Pressable>
      <Pressable
        onPress={() => toggle('/settings')}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={onSettings ? 'Close settings' : 'Settings'}
      >
        <Ionicons
          name={onSettings ? 'close' : 'settings-outline'}
          size={onSettings ? 23 : 21}
          color={onSettings ? theme.colors.brand : theme.colors.text}
        />
      </Pressable>
      <LangToggle />
    </View>
  );
}

export default function TabsLayout() {
  const theme = useTheme();
  const { t } = useLanguage();

  const tab = (
    name: string,
    headerTitle: string,
    label: string,
    iconActive: IoniconName,
    iconInactive: IoniconName,
  ) => (
    <Tabs.Screen
      name={name}
      options={{
        title: headerTitle,
        headerTitle: () => <HeaderTitle text={headerTitle} />,
        tabBarLabel: label,
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons name={focused ? iconActive : iconInactive} size={size} color={color} />
        ),
      }}
    />
  );

  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      backBehavior="history"
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        headerShadowVisible: false,
        headerRight: () => <HeaderActions />,
        // Smooth cross-fade between tabs (no hard cut / white flash).
        animation: 'fade',
        sceneStyle: { backgroundColor: theme.colors.background },
        // Preload all tabs so switching never shows a loading skeleton.
        lazy: false,
        // Freeze off-screen tabs so a language switch only re-renders the
        // visible screen (keeps the EN/ने toggle snappy).
        freezeOnBlur: true,
      }}
    >
      {tab('index', t('appName'), t('tabToday'), 'today', 'today-outline')}
      <Tabs.Screen
        name="reels"
        options={{
          headerShown: false,
          title: t('tabReels'),
          tabBarLabel: t('tabReels'),
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'play-circle' : 'play-circle-outline'}
              size={size}
              color={color}
            />
          ),
        }}
      />
      {tab('finance', t('tabFinance'), t('tabFinance'), 'trending-up', 'trending-up-outline')}
      {tab('world', t('tabWorld'), t('tabWorld'), 'earth', 'earth-outline')}
      {/* Search & Settings stay registered as routes but are reached from the
          top bar (HeaderActions), so they're given quiet header titles. */}
      {tab('search', t('tabSearch'), t('tabSearch'), 'search', 'search-outline')}
      {tab('settings', t('tabSettings'), t('tabSettings'), 'settings', 'settings-outline')}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingRight: 16,
  },
});
