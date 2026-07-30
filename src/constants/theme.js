import { StyleSheet } from 'react-native';

export const theme = {
  colors: {
    background: '#F2F2F7',
    surface: '#FFFFFF',
    border: '#E0E0E0',
    primary: '#0A84FF',
    primaryDisabled: '#B8B8BE',
    text: '#000000',
    textSecondary: '#9A9A9A',
    textLight: '#FFFFFF',
    errorBackground: '#FDE8E8',
    errorBorder: '#F5B5B5',
    errorText: '#A32020',
    typingDot: '#9A9AA0',
  },
};

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  messageArea: {
    flex: 1,
  },
  messageAreaContent: {
    padding: 16,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    padding: 12,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});
