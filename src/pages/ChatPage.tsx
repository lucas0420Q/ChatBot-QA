import { useState } from 'react';
import Header from '../components/Header';
import ChatTimeline from '../components/ChatTimeline';
import ChatComposer from '../components/ChatComposer';
import QAPanelModal from '../components/QAPanelModal';
import type { Message, Attachment } from '../types';
import { API } from '../api/client';

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'a1', role: 'assistant', content: 'Hello! I\'m your QA ChatBot. How can I assist you with testing today?', createdAt: new Date().toISOString()
    },
    {
      id: 'a2', role: 'assistant', content: 'I can help you with:\n• Generating test cases\n• Creating test plans\n• QA best practices\n• Test automation guidance', createdAt: new Date().toISOString()
    },
    {
      id: 'a3', role: 'assistant', content: 'Use the Advanced QA Panel to quickly generate specific types of test cases, or just chat with me directly!', createdAt: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSend = async () => {
    if (!input.trim() && attachments.length === 0) return;
    const userMsg: Message = {
      id: Math.random().toString(36), role: 'user', content: input, attachments, createdAt: new Date().toISOString()
    };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setAttachments([]);
    
    try {
      const res = await API('/chat/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg] })
      }).then(r => r.json());
      
      setMessages(m => [...m, {
        id: Math.random().toString(36), role: 'assistant', content: res.message || 'Thanks for your message!', createdAt: new Date().toISOString()
      }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(m => [...m, {
        id: Math.random().toString(36), role: 'assistant', content: 'Sorry, there was an error processing your message.', createdAt: new Date().toISOString()
      }]);
    }
  };

  const handleAddAttachment = (files: File[]) => {
    setAttachments(a => [
      ...a,
      ...files.map(f => ({
        id: Math.random().toString(36),
        name: f.name,
        size: f.size,
        type: f.type
      }))
    ]);
  };

  const handleExportCSV = async () => {
    try {
      window.location.href = `${API('/testcases/export.csv')}`;
    } catch (error) {
      console.error('Export error:', error);
    }
  };

  const handleGeneratePrompt = (type: string) => {
    setInput(
      `Generate a batch of ${type} test cases for the selected module.\nReturn CSV with columns exactly:\nID,Title,Description,Creation date,Module,Passed,Priority,Expected result,Status,Steps,Attachments\nUse IDs CP-XX and separate Steps with " | ".`
    );
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0b0e11] text-zinc-100">
      <Header onOpenPanel={() => setModalOpen(true)} />
      
      <main className="mx-auto max-w-3xl px-4">
        <ChatTimeline messages={messages} onExportCSV={handleExportCSV} />
        <ChatComposer
          value={input}
          onChange={setInput}
          onSend={handleSend}
          attachments={attachments}
          onAddAttachment={handleAddAttachment}
        />
      </main>

      <QAPanelModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onGeneratePrompt={handleGeneratePrompt}
      />
    </div>
  );
}
