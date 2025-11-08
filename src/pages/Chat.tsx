import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { getShopById } from '@/lib/mockData';
import { storage } from '@/lib/storage';

export default function Chat() {
  const { shopId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const shop = getShopById(shopId || '');
  const currentUser = storage.getCurrentUser();

  useEffect(() => {
    // Load messages from storage
    const allMessages = storage.getMessages();
    const chatMessages = allMessages.filter(
      (m: any) => m.shopId === shopId &&
        (m.senderId === currentUser.id || m.receiverId === currentUser.id)
    );
    setMessages(chatMessages);
  }, [shopId, currentUser.id]);

  const handleSend = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: 'msg_' + Date.now(),
      senderId: currentUser.id,
      receiverId: shop?.sellerId || '',
      shopId: shopId || '',
      text: newMessage,
      timestamp: new Date().toISOString(),
    };

    storage.addMessage(message);
    setMessages([...messages, message]);
    setNewMessage('');

    // Simulate seller response after 1 second
    if (currentUser.role === 'buyer') {
      setTimeout(() => {
        const reply = {
          id: 'msg_' + Date.now(),
          senderId: shop?.sellerId || '',
          receiverId: currentUser.id,
          shopId: shopId || '',
          text: 'Thank you for your message! I will get back to you shortly.',
          timestamp: new Date().toISOString(),
        };
        storage.addMessage(reply);
        setMessages(prev => [...prev, reply]);
      }, 1000);
    }
  };

  const quickMessages = [
    'Is this available?',
    'Can I pick up today?',
    'What are your timings?',
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-screen-sm mx-auto flex items-center space-x-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-lg font-semibold">{shop?.name}</h1>
            <p className="text-xs text-muted-foreground">{shop?.category}</p>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 max-w-screen-sm mx-auto w-full">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No messages yet. Start a conversation!</p>
            <div className="space-y-2">
              <p className="text-sm font-medium">Quick messages:</p>
              {quickMessages.map((msg, i) => (
                <Button
                  key={i}
                  variant="outline"
                  size="sm"
                  onClick={() => setNewMessage(msg)}
                  className="mx-1"
                >
                  {msg}
                </Button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => {
          const isSender = msg.senderId === currentUser.id;
          return (
            <div key={msg.id} className={`flex ${isSender ? 'justify-end' : 'justify-start'}`}>
              <Card
                className={`max-w-[75%] p-3 ${
                  isSender
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <p className={`text-xs mt-1 ${isSender ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </Card>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="sticky bottom-0 bg-card border-t border-border p-4 shadow-lg">
        <div className="max-w-screen-sm mx-auto flex space-x-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1"
          />
          <Button onClick={handleSend} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
