import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FiMinimize2, FiMaximize2 } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import { assistantWelcomeSuggestions } from "./chatbotKnowledge";
import { getAssistantReply } from "./chatbotResponse";
import type { AssistantIntentId } from "./chatbotKnowledge";

interface ConversationEntry {
  question: string | null;
  response: string;
  intentId: AssistantIntentId | null;
  suggestions: readonly string[];
}

function AIAssistant() {
  const [userInput, setUserInput] = useState("");
  const [openChat, setOpenChat] = useState(false);
  const textAreaInput = useRef<HTMLTextAreaElement>(null);
  const [minimizeChat, setMinimizeChat] = useState(true);
  const [isResponding, setIsResponding] = useState(false);
  const [conversationArray, setConversationArray] = useState<
    ConversationEntry[]
  >([
    {
      question: null,
      response: "Welcome, what do you want to know about Suhud?",
      intentId: null,
      suggestions: assistantWelcomeSuggestions,
    },
  ]);
  const divRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (divRef.current) {
      divRef.current.scrollTop = divRef.current.scrollHeight;
    }
  }, [conversationArray]);

  const submitQuestion = (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || isResponding) return;

    const previousIntent = [...conversationArray]
      .reverse()
      .find((entry) => entry.intentId)?.intentId;
    const reply = getAssistantReply(question, previousIntent);

    setIsResponding(true);
    setUserInput("");
    requestAnimationFrame(() => {
      setConversationArray((current) => [
        ...current,
        {
          question,
          response: reply.answer,
          intentId: reply.intentId,
          suggestions: reply.suggestions,
        },
      ]);
      setIsResponding(false);
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && userInput.trim() && !isResponding) {
      e.preventDefault();
      submitQuestion(userInput);
    }
  };

  const handleTextAreaInput = () => {
    if (textAreaInput.current) {
      const textArea = textAreaInput.current;
      textArea.style.height = "auto";
      textArea.style.height = textArea.scrollHeight + "px";
    }
  };

  const renderConversation = () => (
    <div
      ref={divRef}
      className="p-4 flex-col flex gap-8 overflow-auto w-full h-[100%]"
    >
      {conversationArray.map((entry, index) => (
        <div
          key={`${entry.intentId ?? "welcome"}-${index}`}
          className="flex-col flex gap-5 w-full"
        >
          {entry.question && (
            <div className="flex justify-end flex-col w-full gap-4">
              <div className="flex flex-row items-center justify-end gap-2 font-bold">
                <div>You</div>
                <div className="h-[20px] w-[20px] bg-[#0097a7]/20 rounded-full shadow-md p-4 flex items-center justify-center text-lg font-bold">
                  <p className="mt-1">Y</p>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-[#0097a7]/10 p-2 rounded-md">
                  <p>{entry.question}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col justify-start w-full gap-3">
            <div className="flex flex-row items-center justify-start gap-2 font-bold">
              <Image
                src="/suhudimage.jpeg"
                alt="Portfolio assistant"
                width={200}
                height={200}
                className="rounded-full h-[35px] w-[35px] object-cover shadow-md bg-amber-200"
              />
              <p>Suhud&apos;s Assistant</p>
            </div>
            <div className="p-2 rounded-md">
              <p>{entry.response}</p>
              {entry.suggestions.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {entry.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      disabled={isResponding}
                      onClick={() => submitQuestion(suggestion)}
                      className="rounded-full border border-[#0097a7]/30 px-3 py-1.5 text-left text-xs text-[#007c88] transition-colors hover:bg-[#0097a7]/10 disabled:opacity-50 dark:text-[#71d7dc]"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const handleAsk = () => {
    submitQuestion(userInput);
  };

  const popUpPrompt = (
    <div
      className={`${
        openChat ? "hidden" : ""
      } flex items-center justify-end gap-1 md:h-[150px] md:w-[400px] w-[300px] fixed top-[40%] right-0 z-30 cursor-pointer pr-1`}
    >
      <div className="relative">
        <button
          type="button"
          aria-label="Open Suhud's portfolio assistant"
          onClick={() => setOpenChat(true)}
          className="relative flex h-[103px] w-[106px] items-center justify-center transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0097a7]"
        >
          <span
            aria-hidden="true"
            className="absolute h-[70px] w-[70px] animate-spin rounded-full border-4 border-b-slate-900 border-r-amber-500 border-t-[#0097a7] md:h-[106px] md:w-[106px]"
          ></span>

          <span className="flex h-[60px] w-[60px] items-center rounded-full md:h-[100px] md:w-[100px]">
            <Image
              src="/suhudimage.jpeg"
              alt="AI Assistant"
              width={100}
              height={100}
              className="rounded-full object-cover border-2"
            />
          </span>
        </button>
      </div>
    </div>
  );

  const chatDialog = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Suhud's portfolio assistant"
      className={`bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border dark:border-gray-500 transition-colors rounded-xl ${
        minimizeChat
          ? "lg:h-[80%] lg:w-[25%] md:h-[70%] md:w-[25%] h-[80%] w-[80%] "
          : "md:h-[80%] md:w-[80%] h-[80%] w-[80%]"
      } shadow-lg gap-2 pt-4 flex flex-col items-center justify-between fixed top-[10%] md:right-8 right-5 z-50`}
    >
      <div className="flex items-center justify-between w-full px-5">
        <h2 className="text-xl font-extrabold">Suhud&apos;s Assistant</h2>
        <div className="flex flex-row gap-3">
          {minimizeChat ? (
            <button
              type="button"
              aria-label="Maximise chat"
              onClick={() => setMinimizeChat(false)}
              className="rounded-md p-1 hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <FiMaximize2 title="Maximize Chat" className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              aria-label="Minimise chat"
              onClick={() => setMinimizeChat(true)}
              className="rounded-md p-1 hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <FiMinimize2 title="Minimize Chat" className="h-5 w-5" />
            </button>
          )}

          <button
            type="button"
            aria-label="Close chat"
            onClick={() => setOpenChat(false)}
            className="rounded-md p-1 hover:bg-red-600 hover:text-white"
          >
            <IoCloseSharp title="Close Chat" className="h-5 w-5" />
          </button>
        </div>
      </div>

      {renderConversation()}
      <div className="w-full p-4 flex flex-col gap-3 justify-center">
        {isResponding && (
          <div
            className="animate-pulse rounded-md bg-[#0097a7]/10 p-2 text-[#007c88] flex gap-3 items-center justify-center font-semibold dark:text-[#71d7dc]"
            role="status"
            aria-live="polite"
          >
            Finding a relevant portfolio answer…
            <div className="w-6 h-6 border-4 border-r-amber-500 border-t-darkBlue2 border-l-cyan-500 rounded-full animate-spin"></div>
          </div>
        )}
        <textarea
          className={`resize-none placeholder-darkBlue3/60 min-h-[100px] w-full max-h-[150px] shadow-md bg-[#0097a7]/10 border border-[#0097a7]/20 rounded-xl p-4 outline-hidden overflow-auto`}
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onInput={handleTextAreaInput}
          onKeyDown={handleKeyDown}
          ref={textAreaInput}
          placeholder="Ask about Suhud..."
        />
        <div className="flex flex-row gap-5 justify-between items-center px-5">
          <button
            title="Ask"
            disabled={userInput.trim() === "" || isResponding}
            className={`bg-[#0097a7] text-white hover:bg-[#0097a7]/80 shadow-md rounded-full ${
              minimizeChat ? "w-1/2" : "text-[17px] w-1/3"
            } p-2 cursor-pointer font-bold disabled:cursor-not-allowed`}
            onClick={handleAsk}
          >
            Ask
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {openChat && chatDialog}
      {popUpPrompt}
    </div>
  );
}

export default AIAssistant;
