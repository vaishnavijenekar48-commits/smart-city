import React from 'react';
import { motion } from 'framer-motion';

export default function AlertOverlay({ alertLevel, floodLevel, totalPop }) {
    if (alertLevel === 'NORMAL') return null;

    return (
        <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="alert-overlay"
            style={{
                background: alertLevel === 'CRITICAL' ? 'rgba(220, 38, 38, 0.95)' : 'rgba(234, 88, 12, 0.95)',
                border: `1px solid ${alertLevel === 'CRITICAL' ? '#f87171' : '#fb923c'}`,
                color: 'white',
                boxShadow: `0 10px 40px ${alertLevel === 'CRITICAL' ? 'rgba(220, 38, 38, 0.4)' : 'rgba(234, 88, 12, 0.4)'}`
            }}
        >
            <div className="ao-icon">⚠️</div>
            <div className="ao-body">
                <div className="ao-title">{alertLevel} ALERT IN EFFECT</div>
                <div className="ao-sub" style={{ opacity: 0.9 }}>{floodLevel} Surge · {totalPop} at Risk</div>
            </div>
            <div className="ao-action" style={{ borderLeft: '1px solid rgba(255,255,255,0.5)', paddingLeft: 10, fontSize: '0.7rem' }}>
                AWAITING<br />PROTOCOL
            </div>
        </motion.div>
    );
}
