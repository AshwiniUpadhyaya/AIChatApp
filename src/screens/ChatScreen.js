import { useEffect, useState, useRef } from 'react';
import { ScrollView, Text, View, KeyboardAvoidingView, Platform, Alert, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../constants/theme';
import { loadMessages, saveMessages, clearMessages } from '../storage/chatStorage';
import { fetchGeminiReply } from '../services/geminiService';
import MessageBubble from '../components/MessageBubble';
import TypingIndicator from '../components/TypingIndicator';
import ChatInput from '../components/ChatInput';

export default function ChatScreen() {
  const scrollViewRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    async function initMessages() {
      const stored = await loadMessages();
      setMessages(stored);
      setIsLoaded(true);
    }
    initMessages();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    saveMessages(messages);
  }, [messages, isLoaded]);

  async function handleSend() {
    if (draft.trim().length === 0 || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: draft.trim(),
    };

    const conversation = [...messages, userMessage];

    setMessages(conversation);
    setDraft('');
    setIsLoading(true);

    try {
      const replyText = await fetchGeminiReply(conversation);

      setMessages((previous) => [
        ...previous,
        { id: `${Date.now()}-ai`, role: 'assistant', text: replyText },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        { id: `${Date.now()}-error`, role: 'error', text: error.message },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleClearChat() {
    Alert.alert(
      'Clear Chat',
      'Are you sure you want to delete this conversation?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            setMessages([]);
            clearMessages();
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={globalStyles.screen} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={globalStyles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={globalStyles.header}>
          <Text style={globalStyles.headerTitle}>AI Chat</Text>
          <Pressable onPress={handleClearChat}>
            <Text style={{ color: '#0A84FF', fontSize: 16 }}>Clear</Text>
          </Pressable>
        </View>

        <ScrollView
          ref={scrollViewRef}
          style={globalStyles.messageArea}
          contentContainerStyle={[
            globalStyles.messageAreaContent,
            messages.length === 0 && { flexGrow: 1, justifyContent: 'center' }
          ]}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.length === 0 && isLoaded ? (
            <Text style={{ textAlign: 'center', color: '#9A9A9A', fontSize: 16 }}>
              Send a message to start chatting
            </Text>
          ) : (
            messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))
          )}

          {isLoading && <TypingIndicator />}
        </ScrollView>

        <ChatInput
          draft={draft}
          setDraft={setDraft}
          onSend={handleSend}
          disabled={isLoading}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
