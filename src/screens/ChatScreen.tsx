import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const ChatScreen = () => {
  const navigation = useNavigation();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello, I'm here to assist you with any questions related to government services. How can I help you today?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [showQuickActions, setShowQuickActions] = useState(true);

  const sendMessage = (customText?: string) => {
    const messageText = customText || inputText;
    if (!messageText.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    setShowQuickActions(false);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getBotResponse(messageText),
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('appointment') || lowerMessage.includes('ds')) {
      return "I can help you schedule a DS appointment. You'll need to provide your NIC number, preferred date, and the type of service you need. Would you like me to guide you through the process?";
    } else if (lowerMessage.includes('license') || lowerMessage.includes('vehicle')) {
      return "For vehicle license renewal, you can upload your current license and registration documents. The process typically takes 3-5 business days. Do you need help with the renewal process?";
    } else if (lowerMessage.includes('certificate') || lowerMessage.includes('copy')) {
      return "I can assist with certificate copy requests. We offer birth certificates, marriage certificates, and other official documents. Which type of certificate do you need?";
    } else if (lowerMessage.includes('fine') || lowerMessage.includes('traffic')) {
      return "You can check your traffic fines by entering your vehicle number or NIC. I can also help you pay fines online. Would you like to check for any pending fines?";
    } else {
      return "I'm here to help with government services including appointments, vehicle services, certificates, and more. Could you please specify what service you need assistance with?";
    }
  };

  const quickActions = [
    { title: 'DS Appointment', screen: 'DSAppointment' },
    { title: 'Vehicle License Renewal', screen: 'VehicleLicense' },
    { title: 'Certificate Copy', screen: 'CertificateCopy' },
    { title: 'Traffic Fines', screen: 'TrafficFines' },
    { title: 'Vehicle Information', screen: 'VehicleInfo' },
  ];

  const handleQuickActionPress = (action: { title: string; screen: string }) => {
    navigation.navigate(action.screen as never);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Chat" showProfile={true} />
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        

        {/* Messages */}
        <ScrollView style={styles.messagesContainer} contentContainerStyle={styles.messagesContent}>
          {messages.map((message) => (
            <View key={message.id}>
              {!message.isUser && (
                <View style={styles.botMessageContainer}>
                  <View style={styles.botAvatar}>
                    <Text style={styles.botAvatarText}>🤖</Text>
                  </View>
                  <Text style={styles.botLabel}>Govi Service Assistant</Text>
                </View>
              )}
              <View
                style={[
                  styles.messageItem,
                  message.isUser ? styles.userMessage : styles.botMessage,
                ]}
              >
                <Text style={[
                  styles.messageText,
                  message.isUser ? styles.userMessageText : styles.botMessageText,
                ]}>
                  {message.text}
                </Text>
                {message.isUser && (
                  <View style={styles.userInfo}>
                    <Text style={styles.userName}>Nimal Perera</Text>
                  </View>
                )}
              </View>
              
              {!message.isUser && message.id === 1 && showQuickActions && (
                <View style={styles.quickActionsInline}>
                  {quickActions.map((action, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.quickActionInlineButton}
                      onPress={() => handleQuickActionPress(action)}
                    >
                      <Text style={styles.quickActionInlineText}>{action.title}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          ))}
        </ScrollView>

        {/* Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Your Message"
            placeholderTextColor="#999999"
            multiline
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  keyboardView: {
    flex: 1,
  },
  
  messagesContainer: {
    flex: 1,
  },
  messagesContent: { padding: 16 },
  botMessageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  botAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  botAvatarText: {
    fontSize: 12,
  },
  botLabel: {
    fontSize: 12,
    color: '#666666',
  },
  messageItem: {
    marginBottom: 16,
    maxWidth: '85%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#000000',
    borderRadius: 16,
    borderBottomRightRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    marginLeft: 32,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 18,
  },
  userMessageText: {
    color: '#FFFFFF',
  },
  botMessageText: {
    color: '#000000',
  },
  userInfo: {
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  userName: {
    fontSize: 12,
    color: '#666666',
  },
  quickActionsInline: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: 32,
    marginTop: 8,
    gap: 8,
  },
  quickActionInlineButton: {
    backgroundColor: '#F0F0F0',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  quickActionInlineText: {
    fontSize: 12,
    color: '#000000',
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#D9D9D9',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    maxHeight: 100,
    fontSize: 14,
    color: '#000000',
    backgroundColor: '#FFFFFF',
  },
});

export default ChatScreen;