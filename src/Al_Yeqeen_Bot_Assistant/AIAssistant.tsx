import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FiMinimize2, FiMaximize2 } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";

function AIAssistant() {
  const [userInput, setUserInput] = useState("");
  const [openChat, setOpenChat] = useState(false);
  const textAreaInput = useRef<HTMLTextAreaElement>(null);
  const [minimizeChat, setMinimizeChat] = useState(true);
  const [fetchingResponse, setFetchingResponse] = useState(false);

  const [conversationArray, setConversationArray] = useState<
    [string, string][]
  >([["", "Welcome, what do you want to know about Suhud?"]]);
  const divRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (divRef.current) {
      divRef.current.scrollTop = divRef.current.scrollHeight;
    }
  }, [conversationArray]);

  const fetchData = async () => {
    const question = userInput.trim();
    if (!question || fetchingResponse) return;

    setFetchingResponse(true);
    setUserInput("");
    try {
      const response = await fetch("/api/portfolio-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "The assistant is unavailable.");

      setConversationArray((current) => [
        ...current,
        [question, result.answer],
      ]);
    } catch {
      setConversationArray((current) => [
        ...current,
        [
          question,
          "Sorry, I could not get a response just now. Please try again shortly.",
        ],
      ]);
    } finally {
      setFetchingResponse(false);
    }
  };

  const handleTextAreaInput = () => {
    if (textAreaInput.current) {
      const textArea = textAreaInput.current;
      textArea.style.height = "auto";
      textArea.style.height = textArea.scrollHeight + "px";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      e.key === "Enter" &&
      !e.shiftKey &&
      userInput.trim() !== "" &&
      !fetchingResponse
    ) {
      e.preventDefault(); // Prevent new line in textarea

      fetchData();
    }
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

      <div
        ref={divRef}
        className="p-4 flex-col flex gap-8 overflow-auto w-full h-[100%]"
      >
        {conversationArray.map(([prompt, response], index) => (
          <div key={index} className="flex-col flex gap-5 w-full">
            {prompt !== "" && (
              <div className="flex justify-end flex-col w-full gap-4">
                <div className="flex flex-row items-center justify-end gap-2 font-bold ">
                  <div className="">You</div>
                  <div className="h-[20px] w-[20px] bg-[#0097a7]/20 rounded-full shadow-md p-4 flex items-center justify-center text-lg font-bold">
                    <p className="mt-1">Y</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className={`bg-[#0097a7]/10 p-2 rounded-md ]`}>
                    <p>{prompt}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col justify-start w-full gap-3">
              <div className="flex flex-row items-center justify-start gap-2 font-bold ">
                <Image
                  src="/suhudimage.jpeg"
                  alt="AI Assistant"
                  width={200}
                  height={200}
                  className="rounded-full h-[35px] w-[35px] object-cover shadow-md bg-amber-200"
                />
                <p className="">Suhud&apos;s Assistant</p>
              </div>
              <div className={`p-2 rounded-md`}>
                <p>{response}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="w-full p-4 flex flex-col gap-3 justify-center">
        {fetchingResponse && (
          <div className="animate-pulse bg-gray-300 rounded-md p-2 text-darkBlue3 flex gap-5 items-center justify-center font-bold">
            Fetching Response about Suhud......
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
            disabled={userInput.trim() === "" || fetchingResponse}
            className={`bg-[#0097a7] text-white hover:bg-[#0097a7]/80 shadow-md rounded-full ${
              minimizeChat ? "w-1/2" : "text-[17px] w-1/3"
            } p-2 cursor-pointer font-bold disabled:cursor-not-allowed`}
            onClick={fetchData}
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
