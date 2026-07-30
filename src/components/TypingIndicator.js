import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { theme } from '../constants/theme';

export default function TypingIndicator() {
  const [activeDot, setActiveDot] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveDot((current) => (current + 1) % 3);
    }, 350);

    return () => clearInterval(timer);
  }, []);

  return (
    <View style={[styles.bubble, styles.assistantBubble, styles.typingBubble]}>
      {[0, 1, 2].map((index) => (
        <View
          key={index}
          style={[styles.dot, index === activeDot && styles.dotActive]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '80%',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 18,
    marginBottom: 10,
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 14,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: theme.colors.typingDot,
    opacity: 0.35,
  },
  dotActive: {
    opacity: 1,
  },
});
