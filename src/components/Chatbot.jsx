import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/251930782866?s=p";

const Chatbot = () => {
  const [open, setOpen] = useState(false);

  const openWhatsApp = () => {
    window.open(WHATSAPP_LINK, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3">
      {/* Chat Panel */}
      {open && (
        <div className="w-[320px] sm:w-[360px] glass-strong rounded-2xl overflow-hidden shadow-2xl border border-primary/30 animate-fade-in">
          {/* Header */}
          <div className="bg-primary/90 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Enas Beshir</p>
                <p className="text-white/80 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 bg-surface/80">
            <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%]">
              <p className="text-sm text-foreground leading-relaxed">
                👋 Hi there! I'm{" "}
                <span className="font-semibold text-primary">Enas Beshir</span>,
                a Full-Stack Developer & Digital Marketer.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%]">
              <p className="text-sm text-foreground leading-relaxed">
                I build responsive web applications, integrate AI-powered
                solutions, and help businesses grow online. 
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%]">
              <p className="text-sm text-foreground leading-relaxed">
                Have a project or question? Let's chat on WhatsApp — 
              </p>
            </div>

            <button
              onClick={openWhatsApp}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium py-3 rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/25"
            >
              <Send className="w-4 h-4" />
              Chat on WhatsApp
            </button>

            <p className="text-[11px] text-muted-foreground text-center">
              Opens WhatsApp · +251 930 782 866
            </p>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open chat"
        className="relative w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 shadow-xl shadow-orange-500/30 flex items-center justify-center text-white hover:scale-105 transition-transform duration-300"
      >
        {open ? (
          <X className="w-7 h-7" />
        ) : (
          <MessageCircle className="w-7 h-7" />
        )}

        {/* Green online tick badge — matches your reference image */}
        {!open && (
          <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-green-500 border-2 border-background flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
        )}
      </button>
    </div>
  );
};

export default Chatbot;
