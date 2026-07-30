import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';

export default function MessageBubble({ message }) {
  return (
    <View style={[styles.bubble, bubbleStyleFor(message.role)]}>
      <Text style={[styles.bubbleText, bubbleTextStyleFor(message.role)]}>
        {message.text}
      </Text>
    </View>
  );
}

function bubbleStyleFor(role) {
  if (role === 'user') return styles.userBubble;
  if (role === 'error') return styles.errorBubble;
  return styles.assistantBubble;
}

function bubbleTextStyleFor(role) {
  if (role === 'user') return styles.userBubbleText;
  if (role === 'error') return styles.errorBubbleText;
  return null;
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '80%',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 18,
    marginBottom: 10,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: theme.colors.primary,
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  errorBubble: {
    alignSelf: 'center',
    maxWidth: '95%',
    backgroundColor: theme.colors.errorBackground,
    borderWidth: 1,
    borderColor: theme.colors.errorBorder,
  },
  bubbleText: {
    fontSize: 16,
    lineHeight: 22,
    color: theme.colors.text,
  },
  userBubbleText: {
    color: theme.colors.textLight,
  },
  errorBubbleText: {
    fontSize: 14,
    color: theme.colors.errorText,
  },
});
