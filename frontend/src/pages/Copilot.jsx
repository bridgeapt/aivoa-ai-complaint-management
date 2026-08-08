import { useState } from "react";

function Copilot() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm AIVOA Copilot. Ask me about complaint severity, priority, risk, investigation steps, or CAPA recommendations.",
    },
  ]);

  const [input, setInput] = useState("");

  const getResponse = (question) => {
    const q = question.toLowerCase();

    if (
      q.includes("severity") ||
      q.includes("serious") ||
      q.includes("high")
    ) {
      return "For a high-severity complaint, prioritize immediate investigation, verify the affected batch, assess patient/customer impact, and escalate according to your complaint-handling procedure.";
    }

    if (q.includes("risk")) {
      return "Risk should be assessed using factors such as product impact, customer safety, complaint frequency, batch involvement, and potential regulatory impact. A high-risk complaint should receive immediate review.";
    }

    if (q.includes("priority")) {
      return "Priority can be determined from severity, customer impact, product safety implications, and urgency. High-severity or potentially safety-related complaints should normally receive high priority.";
    }

    if (
      q.includes("capa") ||
      q.includes("corrective") ||
      q.includes("preventive")
    ) {
      return "A suitable CAPA approach is: identify the root cause, contain the affected product or batch, define corrective action, implement preventive controls, and verify effectiveness.";
    }

    if (
      q.includes("investigate") ||
      q.includes("investigation")
    ) {
      return "Start by reviewing the complaint details, product and batch information, manufacturing records, distribution history, previous complaints, and any available evidence. Document findings and determine the root cause.";
    }

    if (
      q.includes("batch") ||
      q.includes("lot")
    ) {
      return "The batch or lot number is important for traceability. Use it to check manufacturing records, quality-control results, distribution information, and other complaints involving the same batch.";
    }

    if (
      q.includes("complaint") ||
      q.includes("analyze")
    ) {
      return "I recommend reviewing the customer, product, batch, complaint type, severity, priority, and risk together. Then determine whether containment, escalation, investigation, or CAPA is required.";
    }

    return "I can help with complaint investigation, severity assessment, priority, risk evaluation, batch investigation, root-cause analysis, and CAPA recommendations. Try asking one of those.";
  };

  const sendMessage = () => {
    const question = input.trim();

    if (!question) return;

    const answer = getResponse(question);

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: question,
      },
      {
        role: "assistant",
        text: answer,
      },
    ]);

    setInput("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8FAFC",
        padding: "36px 40px",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "28px" }}>
        <div
          style={{
            color: "#7C3AED",
            fontSize: "13px",
            fontWeight: "700",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          AI Assistant
        </div>

        <h1
          style={{
            margin: "7px 0 0",
            fontSize: "30px",
            color: "#0F172A",
          }}
        >
          AI Copilot
        </h1>

        <p
          style={{
            color: "#64748B",
            marginTop: "8px",
          }}
        >
          Intelligent assistance for complaint investigation and analysis.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "260px 1fr",
          gap: "22px",
          maxWidth: "1100px",
        }}
      >
        {/* Suggestions */}
        <div
          style={{
            background: "white",
            border: "1px solid #E2E8F0",
            borderRadius: "18px",
            padding: "22px",
            height: "fit-content",
          }}
        >
          <h3 style={{ marginTop: 0 }}>
            Ask Copilot
          </h3>

          <p
            style={{
              color: "#64748B",
              fontSize: "13px",
              lineHeight: "1.5",
            }}
          >
            Get quick guidance for complaint handling.
          </p>

          {[
            "How should I assess risk?",
            "What should I check during investigation?",
            "How do I determine priority?",
            "Suggest CAPA actions",
          ].map((question) => (
            <button
              key={question}
              onClick={() => {
                setInput(question);
              }}
              style={{
                width: "100%",
                textAlign: "left",
                marginTop: "10px",
                padding: "11px 12px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: "10px",
                color: "#334155",
                cursor: "pointer",
                fontSize: "13px",
              }}
            >
              {question}
            </button>
          ))}
        </div>

        {/* Chat */}
        <div
          style={{
            background: "white",
            border: "1px solid #E2E8F0",
            borderRadius: "18px",
            overflow: "hidden",
            minHeight: "560px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Chat header */}
          <div
            style={{
              padding: "18px 22px",
              borderBottom: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "12px",
                background: "#F3E8FF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "21px",
              }}
            >
              🤖
            </div>

            <div>
              <strong>AIVOA Copilot</strong>

              <div
                style={{
                  color: "#16A34A",
                  fontSize: "12px",
                  marginTop: "3px",
                }}
              >
                ● Ready for analysis
              </div>
            </div>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: "24px",
              overflowY: "auto",
            }}
          >
            {messages.map((message, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent:
                    message.role === "user"
                      ? "flex-end"
                      : "flex-start",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    maxWidth: "75%",
                    padding: "13px 16px",
                    borderRadius: "14px",
                    background:
                      message.role === "user"
                        ? "#2563EB"
                        : "#F1F5F9",
                    color:
                      message.role === "user"
                        ? "white"
                        : "#334155",
                    lineHeight: "1.55",
                    fontSize: "14px",
                  }}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div
            style={{
              padding: "16px",
              borderTop: "1px solid #E2E8F0",
              display: "flex",
              gap: "10px",
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about a complaint..."
              style={{
                flex: 1,
                padding: "13px 15px",
                border: "1px solid #CBD5E1",
                borderRadius: "11px",
                outline: "none",
                fontSize: "14px",
              }}
            />

            <button
              onClick={sendMessage}
              style={{
                padding: "0 20px",
                border: "none",
                borderRadius: "11px",
                background: "#7C3AED",
                color: "white",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Copilot;