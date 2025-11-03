"use client";

export default function AnimatedBackground({ variant = "fixed" }) {
  const positionClass = variant === "absolute" ? "absolute" : "fixed";
  
  return (
    <>
      <div className={`${positionClass} inset-0 -z-10 h-full w-full overflow-hidden bg-[#f8fafc]`}>
        {/* Blue gradients with wider coverage */}
        <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[1800px] h-[800px] rounded-full bg-blue-500/15 blur-[150px]" />
        <div className="absolute -bottom-1/4 left-1/4 w-[1500px] h-[600px] rounded-full bg-blue-600/15 blur-[130px] rotate-12" />
        <div className="absolute top-1/3 -right-1/4 w-[1200px] h-[600px] rounded-full bg-blue-400/15 blur-[120px] -rotate-6" />
        <div className="absolute top-2/3 left-1/3 w-[1000px] h-[500px] rounded-full bg-blue-500/10 blur-[100px] rotate-45" />
        
        {/* Additional subtle color layers */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full bg-gradient-radial from-blue-400/5 to-transparent blur-[100px]" />
        <div className="absolute -top-1/2 left-0 w-full h-[500px] bg-linear-to-b from-blue-50/30 to-transparent" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(#2563eb 0.5px, transparent 0.5px)`,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Animated floating dots */}
        <div className="absolute inset-0">
          {/* Extra large dots */}
          <div
            className="absolute top-1/6 left-1/6 w-3 h-3 rounded-full bg-blue-500/30"
            style={{
              animation:
                "pulse 6s infinite, float 12s infinite, spin 20s linear infinite",
            }}
          />
          <div
            className="absolute bottom-1/6 right-1/6 w-3 h-3 rounded-full bg-blue-600/30"
            style={{
              animation:
                "pulse 6s infinite 2s, float 12s infinite 2s, spin 20s linear infinite",
            }}
          />

          {/* Large dots with pulse and float */}
          <div
            className="absolute top-1/4 left-1/4 w-2.5 h-2.5 rounded-full bg-blue-500/40"
            style={{ animation: "pulse 4s infinite, float 8s infinite" }}
          />
          <div
            className="absolute top-2/3 left-1/3 w-2.5 h-2.5 rounded-full bg-blue-600/40"
            style={{ animation: "pulse 4s infinite 1s, float 9s infinite 1s" }}
          />
          <div
            className="absolute top-1/3 right-1/4 w-2.5 h-2.5 rounded-full bg-blue-500/40"
            style={{ animation: "pulse 4s infinite 2s, float 7s infinite 2s" }}
          />
          <div
            className="absolute bottom-1/4 right-1/3 w-2.5 h-2.5 rounded-full bg-blue-600/40"
            style={{
              animation: "pulse 4s infinite 3s, float 10s infinite 1.5s",
            }}
          />
          <div
            className="absolute top-1/2 right-1/2 w-2.5 h-2.5 rounded-full bg-blue-500/40"
            style={{
              animation: "pulse 4s infinite 1.5s, float 8s infinite 3s",
            }}
          />

          {/* Medium dots with different timing */}
          <div
            className="absolute top-1/6 right-1/4 w-2 h-2 rounded-full bg-blue-400/30"
            style={{
              animation: "pulse 5s infinite 2.5s, float 9s infinite 2s",
            }}
          />
          <div
            className="absolute bottom-1/3 left-1/5 w-2 h-2 rounded-full bg-blue-500/30"
            style={{
              animation: "pulse 5s infinite 1.8s, float 8s infinite 1.5s",
            }}
          />
          <div
            className="absolute top-2/5 right-1/6 w-2 h-2 rounded-full bg-blue-600/30"
            style={{
              animation: "pulse 5s infinite 3.2s, float 7s infinite 2.8s",
            }}
          />
          <div
            className="absolute bottom-2/3 right-1/5 w-2 h-2 rounded-full bg-blue-400/30"
            style={{
              animation: "pulse 5s infinite 2.1s, float 9s infinite 1.7s",
            }}
          />
          <div
            className="absolute top-3/4 left-1/3 w-2 h-2 rounded-full bg-blue-500/30"
            style={{
              animation: "pulse 5s infinite 1.4s, float 8s infinite 2.3s",
            }}
          />

          {/* Small dots with faster animations */}
          <div
            className="absolute top-3/4 right-1/5 w-1.5 h-1.5 rounded-full bg-blue-400/20"
            style={{
              animation: "pulse 3s infinite 1.2s, float 6s infinite 1s",
            }}
          />
          <div
            className="absolute bottom-1/5 left-1/4 w-1.5 h-1.5 rounded-full bg-blue-500/20"
            style={{
              animation: "pulse 3s infinite 2.4s, float 6s infinite 2s",
            }}
          />
          <div
            className="absolute top-1/3 left-1/6 w-1.5 h-1.5 rounded-full bg-blue-600/20"
            style={{
              animation: "pulse 3s infinite 3.6s, float 6s infinite 3s",
            }}
          />
          <div
            className="absolute bottom-2/5 right-1/3 w-1.5 h-1.5 rounded-full bg-blue-400/20"
            style={{
              animation: "pulse 3s infinite 1.8s, float 6s infinite 1.5s",
            }}
          />

          {/* Tiny dots */}
          <div
            className="absolute top-1/2 left-2/3 w-1 h-1 rounded-full bg-blue-400/20"
            style={{
              animation: "pulse 2s infinite 1s, float 5s infinite 0.5s",
            }}
          />
          <div
            className="absolute bottom-1/3 right-2/3 w-1 h-1 rounded-full bg-blue-500/20"
            style={{
              animation: "pulse 2s infinite 1.5s, float 5s infinite 1.5s",
            }}
          />
          <div
            className="absolute top-2/3 left-1/3 w-1 h-1 rounded-full bg-blue-600/20"
            style={{
              animation: "pulse 2s infinite 2s, float 5s infinite 2.5s",
            }}
          />
          <div
            className="absolute bottom-2/3 right-1/2 w-1 h-1 rounded-full bg-blue-400/20"
            style={{
              animation: "pulse 2s infinite 2.5s, float 5s infinite 3.5s",
            }}
          />
        </div>

        {/* Grain effect */}
        <div className={`${positionClass} inset-0 bg-[url('/grain.png')] opacity-10`} />
      </div>

      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(15px, -15px);
          }
          50% {
            transform: translate(-10px, 10px);
          }
          75% {
            transform: translate(10px, -10px);
          }
        }
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}
