import { AnimatePresence, motion as Motion } from 'framer-motion'

function LoadingScreen({ loading }) {
  return (
    <AnimatePresence>
      {loading ? (
        <Motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0d1117]"
        >
          <div className="relative flex flex-col items-center gap-4">
            <Motion.div
              className="h-24 w-24 rounded-full border-2 border-[#58a6ff]/20"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'linear' }}
            />
            <Motion.div
              className="absolute h-24 w-24 rounded-full border-t-2 border-[#2ea043]"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
            />
            <Motion.p
              initial={{ opacity: 0.2 }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-sm uppercase tracking-[0.3em] text-[#c9d1d9]"
            >
              Halvix Technologies
            </Motion.p>
          </div>
        </Motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default LoadingScreen
