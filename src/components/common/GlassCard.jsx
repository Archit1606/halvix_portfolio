function GlassCard({ className = '', children }) {
  return (
    <div
      className={`rounded-xl border border-[#30363d] bg-[#161b22]/85 p-6 shadow-[0_14px_28px_rgba(1,4,9,0.35)] backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  )
}

export default GlassCard
