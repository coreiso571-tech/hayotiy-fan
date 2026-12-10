import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Bot,
  Send,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const STARTER_QUESTIONS = [
  'Pifagor teoremasi hayotda qayerda kerak?',
  'Nega samolyot uchadi?',
  'Binary kod nima uchun 0 va 1?',
  'Qora tuynuk qanday ishlaydi?',
  'Ingliz tilida Present Perfect qachon ishlatiladi?',
  "Murakkab foiz nima va u qanday foyda keltiradi?",
];

function FormattedMessageText({ text }: { text: string }) {
  const lines = text.split('\n');

  const renderInlineBold = (line: string) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-[#F8FAFC]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <div className="space-y-2 text-sm sm:text-[15px] leading-relaxed text-slate-200">
      {lines.map((rawLine, idx) => {
        const trimmed = rawLine.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;

        if (trimmed.startsWith('### ') || trimmed.startsWith('## ')) {
          const heading = trimmed.replace(/^#{2,3}\s+/, '');
          return (
            <p key={idx} className="font-display font-bold text-[#F8FAFC] pt-1">
              {renderInlineBold(heading)}
            </p>
          );
        }

        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-1">
              <span className="text-indigo-400 font-bold mt-0.5" aria-hidden="true">
                •
              </span>
              <span>{renderInlineBold(trimmed.slice(2))}</span>
            </div>
          );
        }

        return <p key={idx}>{renderInlineBold(trimmed)}</p>;
      })}
    </div>
  );
}

export function AiQuestionsSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Assalomu alaykum! Men **AI Ustoz**man. Matematika, Fizika, Ingliz tili, Informatika yoki Astronomiya bo'yicha istalgan savolingizni bering — men sizga oddiy tilda va albatta real hayotiy misollar bilan tushuntirib beraman.",
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForApi = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(
          typeof data?.error === 'string'
            ? data.error
            : "AI Ustozdan javob olishda xatolik yuz berdi."
        );
        return;
      }

      const aiReply: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'model',
        text: data.reply,
      };
      setMessages((prev) => [...prev, aiReply]);
    } catch {
      setErrorMsg(
        "Server bilan aloqa uzildi. Iltimos, birozdan so'ng qayta urinib ko'ring."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: "Assalomu alaykum! Men **AI Ustoz**man. Matematika, Fizika, Ingliz tili, Informatika yoki Astronomiya bo'yicha istalgan savolingizni bering — men sizga oddiy tilda va albatta real hayotiy misollar bilan tushuntirib beraman.",
      },
    ]);
    setErrorMsg(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
            <span className="text-purple-300 font-semibold">Jonli AI Ustoz</span>
            <span aria-hidden="true">·</span>
            <span>5 ta fan bo'yicha hayotiy tushuntirishlar</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] mt-2">
            AI ga savollar
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] mt-2 leading-relaxed">
            Qiziqtirgan har qanday mavzuni so'rang yoki quyidagi tayyor savollardan birini
            bosib suhbatni boshlang.
          </p>
        </div>

        {messages.length > 1 && (
          <button
            type="button"
            onClick={handleClearChat}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-900/75 hover:border-slate-700 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            Suhbatni tozalash
          </button>
        )}
      </div>

      {/* Starter Question Chips */}
      <div className="mt-6">
        <p className="text-xs font-medium text-[#94A3B8] mb-2.5">Tez boshlash uchun savollar</p>
        <div className="flex flex-wrap gap-2">
          {STARTER_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => sendMessage(q)}
              className="px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-900/75 hover:bg-indigo-500/15 hover:border-indigo-500/50 text-xs sm:text-sm font-medium text-[#F8FAFC] transition-colors disabled:opacity-50 text-left"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="mt-6 bg-slate-900/75 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
        {/* Messages Thread */}
        <div
          className="p-5 sm:p-6 space-y-5 min-h-[380px] max-h-[540px] overflow-y-auto"
          aria-live="polite"
        >
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3.5 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                    isUser
                      ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300'
                      : 'bg-purple-600/20 border-purple-500/40 text-purple-300'
                  }`}
                >
                  {isUser ? (
                    <User className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Bot className="w-4 h-4" aria-hidden="true" />
                  )}
                </div>

                <div
                  className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3.5 ${
                    isUser
                      ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.22)]'
                      : 'bg-[#070B14]/85 border border-slate-800 text-[#F8FAFC]'
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold mb-1.5 ${
                      isUser ? 'text-indigo-200' : 'text-purple-300'
                    }`}
                  >
                    {isUser ? 'Siz' : 'AI Ustoz'}
                  </p>
                  {isUser ? (
                    <p className="text-sm sm:text-[15px] leading-relaxed">{msg.text}</p>
                  ) : (
                    <FormattedMessageText text={msg.text} />
                  )}
                </div>
              </div>
            );
          })}

          {/* Loading Animation */}
          {loading && (
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-purple-600/20 border border-purple-500/40 text-purple-300">
                <Bot className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="rounded-2xl px-4 py-3.5 bg-[#070B14]/85 border border-slate-800">
                <p className="text-[11px] font-semibold text-purple-300 mb-2">
                  AI Ustoz javob tayyorlamoqda...
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.1s]" />
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" />
                </div>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/35 text-sm text-amber-100 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{errorMsg}</p>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Composer */}
        <form
          onSubmit={handleSubmit}
          className="p-4 sm:p-5 border-t border-slate-800 bg-[#070B14]/80 flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Savolingizni yozing... (masalan: Nega osmon ko'k rangda?)"
            aria-label="AI Ustozga savol yozish"
            className="flex-1 px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700/90 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 text-sm sm:text-base text-[#F8FAFC] placeholder:text-slate-500 focus:outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={loading || !inputValue.trim()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-sm font-semibold transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Yuborish</span>
          </button>
        </form>
      </div>
    </div>
  );
}
