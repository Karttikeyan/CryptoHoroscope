"use client";

import { useEffect, useState } from "react";

const SIGNS = [
  { name: "Aries", symbol: "♈" },
  { name: "Taurus", symbol: "♉" },
  { name: "Gemini", symbol: "♊" },
  { name: "Cancer", symbol: "♋" },
  { name: "Leo", symbol: "♌" },
  { name: "Virgo", symbol: "♍" },
  { name: "Libra", symbol: "♎" },
  { name: "Scorpio", symbol: "♏" },
  { name: "Sagittarius", symbol: "♐" },
  { name: "Capricorn", symbol: "♑" },
  { name: "Aquarius", symbol: "♒" },
  { name: "Pisces", symbol: "♓" },
];

const DAILY_MESSAGE = [
  "Let’s see what the crypto universe has prepared for you today...",
  "The blockchain winds whisper secrets... ready to discover your daily fate?",
  "Today's vibes: bullish? bearish? or pure cosmic chaos? Let's find out!",
  "The stars are syncing blocks for you today. Ready to decode the message?",
];

const MESSAGES: Record<string, string[]> = {
  Aries: ["Your energy boosts your crypto intuition today.", "A surprise opportunity may appear—stay alert."],
  Taurus: ["Stability guides your investments today.", "Patience brings long-term gains."],
  Gemini: ["Communication unlocks new possibilities.", "A clever idea may lead to profit."],
  Cancer: ["Trust your instincts—the market may get emotional.", "Your sensitivity reveals hidden patterns."],
  Leo: ["Your confidence shines—perfect day for bold moves.", "Your presence inspires others in the crypto realm."],
  Virgo: ["Precision leads to smart decisions today.", "Hidden details reveal big insights."],
  Libra: ["Balance is key—avoid extreme trades.", "Harmony attracts positive outcomes."],
  Scorpio: ["Transformation is coming—embrace the change.", "Powerful intuition guides your crypto path."],
  Sagittarius: ["Adventure calls—explore a new project today.", "Optimism brings unexpected luck."],
  Capricorn: ["Discipline pays off—steady progress ahead.", "A long-term goal becomes clearer today."],
  Aquarius: ["Innovation sparks—think outside the box.", "Your creativity leads to breakthrough ideas."],
  Pisces: ["Dream big—your imagination is your superpower.", "Creativity flows into meaningful insights."],
};

export default function CryptoHoroscope() {
  const [mounted, setMounted] = useState(false);
  const [selectedSign, setSelectedSign] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [daily, setDaily] = useState("");
  const [showDaily, setShowDaily] = useState(false);

  useEffect(() => {
    setMounted(true);
    const dailyMsg = DAILY_MESSAGE[Math.floor(Math.random() * DAILY_MESSAGE.length)];
    setDaily(dailyMsg);
    setTimeout(() => setShowDaily(true), 100);
  }, []);

  if (!mounted) return <p style={{ color: "white" }}>Loading…</p>;

  const handleSelect = (sign: string) => {
    setSelectedSign(sign);
    const msgs = MESSAGES[sign];
    setMessage(msgs[Math.floor(Math.random() * msgs.length)]);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        color: "white",
        backgroundImage: `url("/bg.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        textAlign: "center",
        padding: 20,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Título dorado con glow */}
      <h1
        style={{
          fontSize: 42,
          fontWeight: "bold",
          marginBottom: 15,
          color: "#ffcc45",
          textShadow: "0 0 10px #ffcc45, 0 0 20px #ffcc45, 3px 3px 8px black",
        }}
      >
        Crypto Horoscope
      </h1>

      {/* Mensaje diario con animación */}
      <p
        style={{
          fontSize: 30,
          fontWeight: "900",
          marginBottom: 45,
          maxWidth: 700,
          margin: "0 auto",
          lineHeight: 1.4,
          padding: "12px 20px",
          background: "rgba(0,0,0,0.60)",
          borderRadius: 14,
          color: "#ffffff",
          textShadow: `
            -3px -3px 0 #000,
             3px -3px 0 #000,
            -3px  3px 0 #000,
             3px  3px 0 #000
          `,
          opacity: showDaily ? 1 : 0,
          transform: showDaily ? "translateY(0px)" : "translateY(-20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        {daily}
      </p>

      {/* Botones 4x3 llenando ancho dinámicamente */}
      {!selectedSign && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridTemplateRows: "repeat(3, 1fr)",
            gap: "25px", // separación consistente
            width: "100%",
            maxWidth: "100%",
            margin: "0 auto",
            paddingBottom: 40,
            height: "calc(100vh - 300px)",
          }}
        >
          {SIGNS.map((s) => (
            <button
              key={s.name}
              onClick={() => handleSelect(s.name)}
              style={{
                width: "100%",
                height: "70px", // altura ajustada
                borderRadius: 20,
                background: "rgba(0,0,0,0.75)",
                border: "2px solid rgba(255,215,0,0.8)",
                color: "white",
                cursor: "pointer",
                fontSize: 28,
                fontWeight: "bold",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                textShadow:
                  "-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
                transition: "all 0.25s ease",
                padding: "0 15px",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 20px #ffcc45, 0 0 40px #ffcc45, 0 0 60px #ffcc45";
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.07)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
              }}
            >
              <span style={{ fontSize: 50, marginRight: 12 }}>{s.symbol}</span>
              <span>{s.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Resultado del horóscopo */}
      {selectedSign && (
        <div
          style={{
            marginTop: 40,
            padding: 30,
            background: "rgba(0,0,0,0.65)",
            borderRadius: 22,
            textShadow:
              "-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
            maxWidth: 620,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <h2
            style={{
              fontSize: 38,
              marginBottom: 20,
              fontWeight: "bold",
            }}
          >
            {selectedSign}
          </h2>

          <p
            style={{
              fontSize: 28,
              fontWeight: "bold",
              lineHeight: 1.6,
              marginBottom: 25,
            }}
          >
            {message}
          </p>

          <button
            onClick={() => setSelectedSign(null)}
            style={{
              padding: "14px 30px",
              cursor: "pointer",
              background: "rgba(0,0,0,0.7)",
              border: "3px solid rgba(255,255,255,0.6)",
              borderRadius: 16,
              color: "white",
              fontSize: 18,
              textShadow: "2px 2px 4px black",
            }}
          >
            Choose another sign
          </button>
        </div>
      )}
    </div>
  );
}

