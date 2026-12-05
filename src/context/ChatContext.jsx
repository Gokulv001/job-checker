import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_PROFILE, DEFAULT_SYSTEM_PROMPT } from '../config/constants';
import {
  generateConversationTitle,
  streamChatCompletion,
} from '../services/aiService';
import { storageService } from '../services/storageService';

const ChatContext = createContext(null);

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

const SCAN_DELAY_MS = 4000;

export function ChatProvider({ children }) {
  const [conversations, setConversations] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [searchQuery, setSearchQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isWaitingForFirstToken, setIsWaitingForFirstToken] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [errorState, setErrorState] = useState(null);

  const abortControllerRef = useRef(null);
  const scanTimerRef = useRef(null);
  const activeSendSeqRef = useRef(0);
  const conversationsRef = useRef(conversations);

  const clearScanTimer = useCallback(() => {
    if (scanTimerRef.current) {
      clearTimeout(scanTimerRef.current);
      scanTimerRef.current = null;
    }
    setIsScanning(false);
  }, []);

  useEffect(() => {
    return () => {
      if (scanTimerRef.current) {
        clearTimeout(scanTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    conversationsRef.current = conversations;
  }, [conversations]);

  useEffect(() => {
    let mounted = true;
    storageService.loadConversations().then((loaded) => {
      if (!mounted || !Array.isArray(loaded) || loaded.length === 0) return;
      setConversations((prev) => (prev.length > 0 ? prev : loaded));
    });

    return () => {
      mounted = false;
    };
  }, []);

  const activeChat = useMemo(
    () => conversations.find((c) => c.id === activeChatId) || null,
    [conversations, activeChatId]
  );

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sorted = [...conversations].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (!q) return sorted;
    return sorted.filter((chat) => {
      if (chat.title.toLowerCase().includes(q)) return true;
      return chat.messages.some((m) => m.content.toLowerCase().includes(q));
    });
  }, [conversations, searchQuery]);

  const stopGenerating = useCallback(() => {
    activeSendSeqRef.current += 1;
    clearScanTimer();
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsGenerating(false);
    setIsWaitingForFirstToken(false);
  }, [clearScanTimer]);

  const createNewChat = useCallback(() => {
    stopGenerating();
    setErrorState(null);
    setActiveChatId(null);
  }, [stopGenerating]);

  const selectChat = useCallback(
    (id) => {
      if (id === activeChatId) return;
      stopGenerating();
      setErrorState(null);
      setActiveChatId(id);
    },
    [activeChatId, stopGenerating]
  );

  const renameChat = useCallback((id, newTitle) => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    setConversations((prev) =>
      prev.map((chat) => {
        if (chat.id !== id) return chat;
        const updated = { ...chat, title: trimmed, updatedAt: Date.now() };
        storageService.upsertConversationRemote(updated);
        return updated;
      })
    );
  }, []);

  const deleteChat = useCallback(
    (id) => {
      if (id === activeChatId) {
        stopGenerating();
        setActiveChatId(null);
      }
      setConversations((prev) => prev.filter((chat) => chat.id !== id));
      storageService.deleteConversationRemote(id);
    },
    [activeChatId, stopGenerating]
  );

  const clearAllChats = useCallback(() => {
    stopGenerating();
    const ids = conversationsRef.current.map((c) => c.id);
    setConversations([]);
    setActiveChatId(null);
    setErrorState(null);
    ids.forEach((id) => storageService.deleteConversationRemote(id));
  }, [stopGenerating]);

  const runCompletion = useCallback(
    async ({ chatId, historyForApi, assistantMsgId, userPromptForTitle, shouldAutoTitle }) => {
      setIsGenerating(true);
      setIsWaitingForFirstToken(true);
      setErrorState(null);

      const controller = new AbortController();
      abortControllerRef.current = controller;

      let receivedContent = '';

      try {
        const finalContent = await streamChatCompletion({
          messages: historyForApi,
          temperature: 0.3,
          systemPrompt: DEFAULT_SYSTEM_PROMPT,
          signal: controller.signal,
          onToken: (_delta, fullText) => {
            receivedContent = fullText;
            setIsWaitingForFirstToken(false);
            setConversations((prev) =>
              prev.map((chat) => {
                if (chat.id !== chatId) return chat;
                return {
                  ...chat,
                  updatedAt: Date.now(),
                  messages: chat.messages.map((m) =>
                    m.id === assistantMsgId ? { ...m, content: fullText, isError: false } : m
                  ),
                };
              })
            );
          },
        });

        receivedContent = finalContent;

        // Sync completed conversation remotely if Supabase is enabled
        const latestChat = conversationsRef.current.find((c) => c.id === chatId);
        if (latestChat) {
          storageService.upsertConversationRemote(latestChat);
        }

        if (shouldAutoTitle && finalContent.trim()) {
          const generatedTitle = await generateConversationTitle({
            userMessage: userPromptForTitle,
            assistantMessage: finalContent,
          });
          setConversations((prev) =>
            prev.map((chat) => {
              if (chat.id !== chatId) return chat;
              if (chat.title !== 'New Chat') return chat;
              const updated = { ...chat, title: generatedTitle };
              storageService.upsertConversationRemote(updated);
              return updated;
            })
          );
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          // If stopped before any token arrived, remove the empty assistant placeholder
          if (!receivedContent.trim()) {
            setConversations((prev) =>
              prev.map((chat) =>
                chat.id === chatId
                  ? { ...chat, messages: chat.messages.filter((m) => m.id !== assistantMsgId) }
                  : chat
              )
            );
          }
          return;
        }

        const friendlyError =
          err.message || 'The AI service is unavailable right now. Please try again.';
        setErrorState({ chatId, message: friendlyError });

        // Replace empty assistant message with an inline error notice or remove it
        setConversations((prev) =>
          prev.map((chat) => {
            if (chat.id !== chatId) return chat;
            return {
              ...chat,
              messages: chat.messages.map((m) =>
                m.id === assistantMsgId
                  ? {
                      ...m,
                      content: receivedContent || friendlyError,
                      isError: !receivedContent,
                    }
                  : m
              ),
            };
          })
        );
      } finally {
        abortControllerRef.current = null;
        setIsGenerating(false);
        setIsWaitingForFirstToken(false);
      }
    },
    []
  );

  const sendMessage = useCallback(
    async (rawText = '', imageAttachment = null) => {
      const trimmedText = (rawText || '').trim();
      const hasImage = Boolean(imageAttachment?.dataUrl);
      if ((!trimmedText && !hasImage) || isGenerating || isScanning) return;

      const content =
        trimmedText ||
        'Please analyze this job poster image and tell me if the job is real or fake with detailed reasons.';

      clearScanTimer();
      setIsScanning(true);
      scanTimerRef.current = setTimeout(() => {
        setIsScanning(false);
        scanTimerRef.current = null;
      }, SCAN_DELAY_MS);

      const now = Date.now();
      const sendSeq = ++activeSendSeqRef.current;
      const userMsg = {
        id: generateId(),
        role: 'user',
        content,
        ...(hasImage
          ? {
              image: {
                dataUrl: imageAttachment.dataUrl,
                name: imageAttachment.name || 'job-poster.jpg',
                ocrText: imageAttachment.ocrText || '',
              },
            }
          : {}),
        createdAt: now,
      };
      const assistantMsg = {
        id: generateId(),
        role: 'assistant',
        content: '',
        createdAt: now + 1,
      };

      const existingChat = activeChatId
        ? conversationsRef.current.find((c) => c.id === activeChatId)
        : null;
      let targetChatId = existingChat ? existingChat.id : null;
      let existingMessages = [];
      let isBrandNewChat = false;

      if (!existingChat) {
        isBrandNewChat = true;
        targetChatId = generateId();
        const newChat = {
          id: targetChatId,
          title: 'New Chat',
          messages: [userMsg, assistantMsg],
          createdAt: now,
          updatedAt: now,
        };
        conversationsRef.current = [newChat, ...conversationsRef.current];
        setConversations((prev) => [newChat, ...prev]);
        setActiveChatId(targetChatId);
      } else {
        existingMessages = (existingChat.messages || []).filter((m) => !m.isError);
        isBrandNewChat = existingMessages.length === 0 || existingChat.title === 'New Chat';

        setConversations((prev) =>
          prev.map((chat) =>
            chat.id === targetChatId
              ? {
                  ...chat,
                  updatedAt: now,
                  messages: [...chat.messages.filter((m) => !m.isError), userMsg, assistantMsg],
                }
              : chat
          )
        );
      }

      let resolvedUserMsg = userMsg;
      if (hasImage && !userMsg.image.ocrText && imageAttachment.ocrPromise) {
        setIsGenerating(true);
        setIsWaitingForFirstToken(true);
        const extractedText = await imageAttachment.ocrPromise;
        if (activeSendSeqRef.current !== sendSeq) {
          return;
        }
        resolvedUserMsg = {
          ...userMsg,
          image: {
            ...userMsg.image,
            ocrText: extractedText || '',
          },
        };
        setConversations((prev) =>
          prev.map((chat) =>
            chat.id === targetChatId
              ? {
                  ...chat,
                  messages: chat.messages.map((m) =>
                    m.id === userMsg.id ? resolvedUserMsg : m
                  ),
                }
              : chat
          )
        );
      }

      const historyForApi = [...existingMessages, resolvedUserMsg];

      await runCompletion({
        chatId: targetChatId,
        historyForApi,
        assistantMsgId: assistantMsg.id,
        userPromptForTitle:
          trimmedText ||
          (resolvedUserMsg.image?.ocrText
            ? resolvedUserMsg.image.ocrText.slice(0, 120)
            : hasImage
              ? 'Image Verification Check'
              : content),
        shouldAutoTitle: isBrandNewChat,
      });
    },
    [activeChatId, clearScanTimer, isGenerating, isScanning, runCompletion]
  );

  const regenerateResponse = useCallback(
    async (assistantMessageId) => {
      if (isGenerating || !activeChatId) return;
      const chat = conversationsRef.current.find((c) => c.id === activeChatId);
      if (!chat) return;

      const targetIndex = chat.messages.findIndex((m) => m.id === assistantMessageId);
      if (targetIndex === -1) return;

      // Keep messages strictly before this assistant message (ending at the preceding user message)
      const precedingMessages = chat.messages
        .slice(0, targetIndex)
        .filter((m) => !m.isError);

      if (precedingMessages.length === 0) return;

      const newAssistantId = generateId();
      const newAssistantMsg = {
        id: newAssistantId,
        role: 'assistant',
        content: '',
        createdAt: Date.now(),
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeChatId
            ? { ...c, updatedAt: Date.now(), messages: [...precedingMessages, newAssistantMsg] }
            : c
        )
      );

      const lastUserMsg = [...precedingMessages].reverse().find((m) => m.role === 'user');
      await runCompletion({
        chatId: activeChatId,
        historyForApi: precedingMessages,
        assistantMsgId: newAssistantId,
        userPromptForTitle: lastUserMsg?.content || '',
        shouldAutoTitle: chat.title === 'New Chat',
      });
    },
    [activeChatId, clearScanTimer, isGenerating, isScanning, runCompletion]
  );

  const value = {
    conversations,
    filteredConversations,
    activeChat,
    activeChatId,
    searchQuery,
    setSearchQuery,
    isGenerating,
    isWaitingForFirstToken,
    isScanning,
    errorState,
    clearError: () => setErrorState(null),
    profile,
    setAuthProfile: useCallback((nextProfile) => {
      setProfile(nextProfile ? { ...DEFAULT_PROFILE, ...nextProfile } : DEFAULT_PROFILE);
    }, []),
    createNewChat,
    selectChat,
    renameChat,
    deleteChat,
    clearAllChats,
    sendMessage,
    stopGenerating,
    regenerateResponse,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used within ChatProvider');
  return ctx;
}
