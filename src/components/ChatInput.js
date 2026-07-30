import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { globalStyles, theme } from '../constants/theme';

export default function ChatInput({ draft, setDraft, onSend, disabled }) {
  const canSend = draft.trim().length > 0 && !disabled;

  return (
    <View style={globalStyles.inputBar}>
      <TextInput
        style={styles.input}
        value={draft}
        onChangeText={setDraft}
        placeholder="Type a message"
        placeholderTextColor={theme.colors.textSecondary}
        multiline
      />
      <Pressable
        onPress={() => canSend && onSend()}
        disabled={!canSend}
        style={({ pressed }) => [
          styles.sendButton,
          !canSend && styles.sendButtonDisabled,
          pressed && styles.sendButtonPressed,
        ]}
      >
        <Text style={styles.sendButtonText}>Send</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    maxHeight: 120,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: theme.colors.background,
    borderRadius: 20,
    color: theme.colors.text,
  },
  sendButton: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
  },
  sendButtonDisabled: {
    backgroundColor: theme.colors.primaryDisabled,
  },
  sendButtonPressed: {
    opacity: 0.7,
  },
  sendButtonText: {
    color: theme.colors.textLight,
    fontWeight: '600',
  },
});
