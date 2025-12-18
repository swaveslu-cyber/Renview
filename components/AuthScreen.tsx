
import React, { useState } from 'react';
import { Building2, ArrowRight, User, Users, Wrench, ShieldCheck, Check, Briefcase, Loader2, AlertCircle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';

interface AuthScreenProps {
  onLogin: (role: 'Manager' | 'Owner' | 'Tenant' | 'Contractor') => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'Manager' | 'Owner' | 'Tenant' | 'Contractor'>('Manager');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (isSupabaseConfigured()) {
        if (isSignUp) {
          // Real Sign Up
          const { data, error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                role: selectedRole,
                full_name: fullName || email.split('@')[0]
              }
            }
          });
          if (signUpError) throw signUpError;
          if (data.user) {
            // Auto login or wait for email confirmation depending on Supabase settings
            // For this demo, we assume auto-confirm or proceed
            onLogin(selectedRole);
          }
        } else {
          // Real Login
          const { data, error: signInError } = await supabase.auth.signInWithPassword({
            email,
            password
          });
          
          if (signInError) {
            if (signInError.message === 'Invalid login credentials') {
               throw new Error('User not found or incorrect password. Since this is a new database, please "Sign Up" first.');
            }
            throw signInError;
          }
          
          if (data.user) {
            // Retrieve role from metadata if available, else default to selected
            const userRole = data.user.user_metadata?.role || selectedRole;
            onLogin(userRole);
          }
        }
      } else {
        // Fallback Mock Login
        setTimeout(() => {
          onLogin(selectedRole);
          setIsLoading(false);
        }, 800);
        return; // Exit early for mock
      }
    } catch (err: any) {
      console.error("Auth error:", err);
      setError(err.message || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-white animate-fadeIn">
      
      {/* Left Side - Brand & Testimonial */}
      <div className="hidden lg:flex w-1/2 bg-indigo-600 relative overflow-hidden flex-col justify-between p-12 text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full -translate-y-20 translate-x-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400 opacity-20 rounded-full translate-y-20 -translate-x-20 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-indigo-600 font-bold text-xl">
              P
            </div>
            <span className="text-2xl font-bold">PropStream</span>
          </div>
          
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Property management <br/>reimagined for scale.
          </h1>
          <p className="text-indigo-100 text-lg max-w-md">
            Streamline operations, automate maintenance triage with AI, and keep tenants happy—all in one platform.
          </p>
        </div>

        <div className="relative z-10 bg-indigo-700/50 backdrop-blur-sm p-6 rounded-2xl border border-indigo-500/30">
          <div className="flex gap-1 mb-3">
             {[1,2,3,4,5].map(i => <ShieldCheck key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
          </div>
          <p className="text-lg font-medium italic mb-4">
            "PropStream transformed how we handle maintenance. The AI triage alone saves us 10+ hours a week per property manager."
          </p>
          <div className="flex items-center gap-3">
            <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-10 h-10 rounded-full border-2 border-indigo-300" />
            <div>
              <p className="font-bold">Alex Morgan</p>
              <p className="text-xs text-indigo-200 uppercase tracking-wider">Senior Property Manager</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">{isSignUp ? 'Create Account' : 'Welcome back'}</h2>
            <p className="text-gray-500">Please choose your portal to continue</p>
          </div>

          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {(['Manager', 'Owner', 'Tenant', 'Contractor'] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setSelectedRole(role)}
                className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition relative ${
                  selectedRole === role 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                {role === 'Manager' && <Building2 className="w-6 h-6" />}
                {role === 'Owner' && <Briefcase className="w-6 h-6" />}
                {role === 'Tenant' && <User className="w-6 h-6" />}
                {role === 'Contractor' && <Wrench className="w-6 h-6" />}
                <span className="text-xs font-bold">{role}</span>
                {selectedRole === role && <div className="absolute top-2 right-2"><Check className="w-3 h-3 text-indigo-600" /></div>}
              </button>
            ))}
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg flex flex-col gap-1 text-sm text-red-700">
              <div className="flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4" /> Authentication Failed
              </div>
              <div>{error}</div>
              {error.includes('Sign Up') && !isSignUp && (
                 <button 
                   type="button"
                   onClick={() => { setIsSignUp(true); setError(null); }}
                   className="text-left text-xs font-bold underline hover:text-red-900 mt-1 w-fit"
                 >
                   Switch to Sign Up Form &rarr;
                 </button>
              )}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  placeholder="John Doe"
                  required
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="name@company.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                placeholder="••••••••"
                required
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg shadow-lg shadow-indigo-200 transition transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isLoading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> {isSignUp ? 'Creating Account...' : 'Signing in...'}</>
              ) : (
                <>{isSignUp ? 'Sign Up' : 'Sign In'} <ArrowRight className="w-5 h-5" /></>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <button 
                type="button"
                onClick={() => { setIsSignUp(!isSignUp); setError(null); }}
                className="text-indigo-600 font-bold hover:underline"
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
