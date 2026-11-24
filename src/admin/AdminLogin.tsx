import React, { useState } from 'react';
import { loginAdmin, resetAdminPassword } from '../services/authService';
import { isSupabaseConfigured } from '../lib/supabase';
import type { AdminUser } from '../types';
import { Lock, Mail, ArrowRight, ShieldCheck, Database, AlertCircle, CheckCircle2 } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: (user: AdminUser) => void;
  onReturnToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onReturnToSite }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const isConfigured = isSupabaseConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    try {
      const res = await loginAdmin(email, password);
      if (res.success && res.user) {
        onLoginSuccess(res.user);
      } else {
        setErrorMessage(res.error || 'Invalid credentials. Please verify your email and password.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred during authentication.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim()) return;

    try {
      const res = await resetAdminPassword(resetEmail);
      setResetMessage(res.message || 'Password reset instructions dispatched.');
    } catch (err: any) {
      setResetMessage(err.message || 'Failed to dispatch reset instructions.');
    }
  };

  const handleFillDemo = () => {
    setEmail('owner@kkinterior.co');
    setPassword('studio2026');
  };

  return (
    <div className="min-h-screen bg-[#161210] text-[#F5F1E9] flex flex-col justify-between p-6 sm:p-12 relative overflow-hidden font-sans">
      {/* Background Architectural Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(166,139,98,0.15)_0%,_rgba(22,18,16,0.85)_60%,_#0E0B09_100%)] pointer-events-none" />

      {/* Top Bar */}
      <div className="relative z-10 flex justify-between items-center max-w-6xl w-full mx-auto">
        <div className="flex items-center space-x-3">
          <span className="font-serif text-2xl tracking-widest text-[#FAF8F5]">KK</span>
          <span className="text-brass/60">•</span>
          <span className="font-sans text-xs tracking-ultra uppercase text-cream/80">
            Studio Portal
          </span>
        </div>

        <button
          type="button"
          onClick={onReturnToSite}
          className="text-xs tracking-ultra font-sans uppercase text-cream/70 hover:text-white transition-colors border-b border-brass/40 hover:border-brass pb-0.5"
        >
          ← Return to Public Website
        </button>
      </div>

      {/* Main Login Card */}
      <div className="relative z-10 w-full max-w-md mx-auto my-12">
        <div className="bg-[#1E1916]/95 border border-[#44382F] p-8 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-sm">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-12 h-12 mx-auto mb-4 bg-[#2A221C] border border-brass/40 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-brass" />
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl text-cream font-light mb-1.5">
              Client Administration
            </h1>
            <p className="font-sans text-xs text-taupe leading-relaxed">
              Secure studio portal for KK Interiors &amp; Designs.
            </p>
          </div>

          {/* Database Status Pill */}
          <div className="mb-6 p-2.5 bg-[#17120F] border border-[#3C3026] flex items-center justify-between text-[11px] font-sans">
            <div className="flex items-center space-x-2">
              <Database className="w-3.5 h-3.5 text-brass" />
              <span className="text-cream/90">Database Status:</span>
            </div>
            {isConfigured ? (
              <span className="inline-flex items-center space-x-1 text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Supabase Live</span>
              </span>
            ) : (
              <span className="inline-flex items-center space-x-1 text-amber-300 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                <span>Demo / Offline Mode</span>
              </span>
            )}
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="mb-6 p-3 bg-red-950/60 border border-red-800/80 text-red-200 text-xs font-sans flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] uppercase tracking-ultra font-sans text-cream/80 mb-2">
                Administrator Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-taupe absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="owner@kkinterior.co"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-[#140F0D] border border-[#44382F] text-sm text-cream font-sans placeholder-taupe/40 focus:outline-none focus:border-brass transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[11px] uppercase tracking-ultra font-sans text-cream/80">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowResetModal(true)}
                  className="text-[10px] text-brass hover:text-brass/80 font-sans tracking-wide"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-taupe absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-[#140F0D] border border-[#44382F] text-sm text-cream font-sans placeholder-taupe/40 focus:outline-none focus:border-brass transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-brass hover:bg-brass/90 text-espresso text-xs font-sans font-medium tracking-ultra uppercase transition-all duration-300 shadow-md disabled:opacity-50 mt-2"
            >
              <span>{isLoading ? 'Verifying Credentials...' : 'Sign In to Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Fill Option for Testing */}
          {!isConfigured && (
            <div className="mt-6 pt-5 border-t border-[#3C3026] text-center">
              <p className="text-[11px] text-taupe mb-2">
                Testing without Supabase keys yet?
              </p>
              <button
                type="button"
                onClick={handleFillDemo}
                className="text-xs text-brass hover:underline font-sans tracking-wide"
              >
                Auto-fill Demo Credentials
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Password Recovery Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#1E1916] border border-[#44382F] p-8 max-w-sm w-full shadow-2xl">
            <h3 className="font-serif text-xl text-cream font-light mb-2">Password Recovery</h3>
            <p className="text-xs text-taupe mb-4 leading-relaxed font-sans">
              Enter your registered administrator email to receive a secure recovery link.
            </p>

            {resetMessage ? (
              <div className="p-3 bg-emerald-950/60 border border-emerald-800 text-emerald-200 text-xs font-sans mb-4 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{resetMessage}</span>
              </div>
            ) : (
              <form onSubmit={handlePasswordRecovery} className="space-y-4">
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="owner@kkinterior.co"
                  required
                  className="w-full px-4 py-2.5 bg-[#140F0D] border border-[#44382F] text-sm text-cream font-sans focus:outline-none focus:border-brass"
                />
                <div className="flex space-x-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-brass text-espresso text-xs font-sans font-medium uppercase tracking-ultra"
                  >
                    Send Link
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowResetModal(false);
                      setResetMessage('');
                    }}
                    className="px-4 py-2.5 border border-taupe/40 text-taupe text-xs font-sans uppercase tracking-ultra"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {resetMessage && (
              <button
                type="button"
                onClick={() => {
                  setShowResetModal(false);
                  setResetMessage('');
                }}
                className="w-full mt-2 py-2 text-xs text-brass font-sans"
              >
                Close
              </button>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="relative z-10 text-center max-w-6xl w-full mx-auto">
        <span className="text-[10px] font-mono text-taupe/60 tracking-widest uppercase">
          KK Interiors &amp; Designs • Confidential Administrative System
        </span>
      </div>
    </div>
  );
};
