import React from 'react';
import { motion } from 'framer-motion';

export default function LandingPage({ onLaunch }) {

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            backgroundColor: '#020617',
            color: '#f1f5f9',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Inter, sans-serif',
            position: 'relative',
            overflow: 'hidden'
        }} className="landing-bg">

            {/* Background Graphic */}
            <div style={{
                position: 'absolute',
                top: '50%', left: '50%',
                width: '150vw', height: '150vw',
                background: 'radial-gradient(circle, rgba(14,165,233,0.06) 0%, rgba(2,6,23,1) 50%)',
                transform: 'translate(-50%, -50%)',
                zIndex: 0
            }} />

            {/* Hexagon Pattern Overlay */}
            <div style={{
                position: 'absolute', inset: 0, zIndex: 0, opacity: 0.03,
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='100' viewBox='0 0 60 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' stroke-width='1' stroke='%23ffffff' fill='none'/%3E%3C/svg%3E")`,
                backgroundSize: '40px'
            }} />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ zIndex: 1, textAlign: 'center', maxWidth: 850 }}
            >
                <motion.div
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                >
                    <div style={{
                        display: 'inline-block',
                        padding: '4px 12px',
                        background: 'rgba(56, 189, 248, 0.1)',
                        border: '1px solid rgba(56, 189, 248, 0.2)',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        letterSpacing: '0.2em',
                        color: '#38bdf8',
                        marginBottom: '1.5rem',
                        textTransform: 'uppercase',
                        fontWeight: 600
                    }}>
                        <span style={{ animation: 'blink 2s infinite', display: 'inline-block', marginRight: 6 }}>●</span>
                        PUNE REGION DATA CENTER
                    </div>
                    <h1 style={{
                        fontSize: '5.5rem',
                        fontWeight: 800,
                        lineHeight: 1.1,
                        letterSpacing: '-2px',
                        marginBottom: '1rem',
                        background: 'linear-gradient(135deg, #ffffff 0%, #94a3b8 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        PUNE URBAN<br />SHIELD
                    </h1>
                    <p style={{
                        fontSize: '1.3rem',
                        color: '#8f9bb3',
                        marginBottom: '3.5rem',
                        maxWidth: '650px',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                        lineHeight: 1.6,
                        fontWeight: 300
                    }}>
                        Next-gen predictive Smart City infrastructure control powered by <strong style={{ color: '#e2e8f0' }}>Live Fusion Sensors</strong> and <strong style={{ color: '#e2e8f0' }}>AI-Driven H3 Hexgrids</strong>.
                    </p>
                </motion.div>

                <motion.button
                    onClick={onLaunch}
                    whileHover={{ scale: 1.05, boxShadow: "0px 0px 40px rgba(14, 165, 233, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        padding: '20px 52px',
                        fontSize: '1.05rem',
                        fontWeight: 600,
                        color: '#020617',
                        background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
                        border: 'none',
                        borderRadius: '50px',
                        cursor: 'pointer',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    INITIALIZE DASHBOARD
                </motion.button>
            </motion.div>



        </div>
    );
}
