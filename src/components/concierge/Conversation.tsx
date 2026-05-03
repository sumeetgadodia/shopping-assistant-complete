import { useEffect, useRef, useState } from "react";
import { Header } from "./Header";
import { MessageBubble } from "./MessageBubble";
import { ChoicePills } from "./ChoicePills";
import { ProductCarousel } from "./ProductCarousel";
import { OrderCard } from "./OrderCard";
import { TypingIndicator } from "./TypingIndicator";
import { InputBar } from "./InputBar";
import { INITIAL_MESSAGES, buildReply, type Message } from "./conversation";
import type { Product } from "@/lib/products";
import {
  fetchSalesProducts,
  getFollowupOptions,
  getOrderCard,
  getOrCreateChatId,
  getReplyText,
  sendToBot,
} from "./api";

let idCounter = 0;
const newId = () => `m-${Date.now()}-${idCounter++}`;

export function Conversation() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [thinking, setThinking] = useState(false);

  const [chatId, setChatId] = useState("");

  useEffect(() => {
    setChatId(getOrCreateChatId());
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const sendMessage = async (text: string) => {
    if (thinking) return;

    const userMsg: Message = { id: newId(), role: "user", text };
    const previousMessages = messages;

    setMessages((m) => [...m, userMsg]);
    setThinking(true);

    try {
      const apiReply = await sendToBot({
        text,
        userId: "u123",
        chatId,
        messages: previousMessages,
      });

      const followupOptions = getFollowupOptions(apiReply);
      const replyText = getReplyText(apiReply);
      const orderCard = getOrderCard(apiReply);
      let products: Product[] = [];

      try {
        products = await fetchSalesProducts(apiReply);
      } catch (productError) {
        console.warn("Product search failed:", productError);
      }

      setMessages((m) => [
        ...m,
        {
          id: newId(),
          role: "assistant",
          text: replyText || "I have this ready — please choose an option below.",
          pills: followupOptions,
          orderCard,
          products,
        },
      ]);
    } catch (error) {
      console.error("Bot API error:", error);
      const fallback = buildReply(text);
      setMessages((m) => [
        ...m,
        {
          id: newId(),
          role: "assistant",
          text:
            "I’m having trouble connecting right now. Showing a quick demo response instead.",
          ...fallback,
        },
      ]);
    } finally {
      setThinking(false);
    }
  };

  const clearChat = () => {
    setMessages(INITIAL_MESSAGES);
    setThinking(false);
  };

  return (
    <div className="flex h-[100dvh] flex-col bg-background">
      <Header onClear={clearChat} />
      <div ref={scrollRef} className="flex-1 overflow-y-auto" aria-label="Conversation">
        <div className="mx-auto w-full max-w-3xl space-y-5 px-5 pb-8 pt-8">
          {messages.map((m) => (
            <div key={m.id} className="space-y-3">
              {m.text && <MessageBubble role={m.role}>{m.text}</MessageBubble>}

              {m.orderCard && <OrderCard card={m.orderCard} />}

              {m.products && m.products.length > 0 && (
                <ProductCarousel products={m.products} />
              )}

              {m.role === "assistant" && m.pills && m.pills.length > 0 && (
                <div className={m.products && m.products.length > 0 ? "mt-4" : ""}>
                  <ChoicePills options={m.pills} onPick={sendMessage} />
                </div>
              )}
            </div>
          ))}
          {thinking && <TypingIndicator />}
        </div>
      </div>
      <InputBar onSend={sendMessage} disabled={thinking} />
    </div>
  );
}