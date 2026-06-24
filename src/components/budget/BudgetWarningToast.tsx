import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface BudgetWarningToastProps {
    message: string | null
    onDismiss: () => void
}

export const BudgetWarningToast = ({ message, onDismiss }: BudgetWarningToastProps) => {
    useEffect(() => {
        if (!message) return
        const timer = setTimeout(onDismiss, 4000)
        return () => clearTimeout(timer)
    }, [message, onDismiss])

    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="fixed bottom-8 left-1/2 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl"
                    style={{
                        transform: 'translateX(-50%)',
                        background: '#1a1a1a',
                        border: '1px solid rgba(239,68,68,0.3)',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(239,68,68,0.1)',
                        minWidth: '280px',
                        maxWidth: '420px',
                    }}
                >
                    <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0"
                        style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444' }}
                    >
                        ⚠
                    </div>
                    <p
                        className="text-sm flex-1"
                        style={{ color: 'rgba(255,255,255,0.85)', fontFamily: "'DM Sans', sans-serif" }}
                    >
                        {message}
                    </p>
                    <button
                        onClick={onDismiss}
                        className="text-xs bg-transparent border-none cursor-pointer shrink-0 leading-none"
                        style={{ color: 'rgba(255,255,255,0.25)' }}
                        aria-label="Dismiss warning"
                    >
                        ✕
                    </button>
                    <motion.div
                        initial={{ scaleX: 1 }}
                        animate={{ scaleX: 0 }}
                        transition={{ duration: 4, ease: 'linear' }}
                        className="absolute bottom-0 left-0 h-0.5 rounded-b-2xl origin-left"
                        style={{ right: 0, background: 'rgba(239,68,68,0.5)' }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    )
}