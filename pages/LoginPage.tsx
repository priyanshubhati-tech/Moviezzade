import React, { useState } from 'react';
import { UserIcon } from '../components/icons/UserIcon';
import { ShieldCheckIcon } from '../components/icons/ShieldCheckIcon';
import { MailIcon } from '../components/icons/MailIcon';
import { LockIcon } from '../components/icons/LockIcon';

interface LoginPageProps {
  onLogin: (role: 'user' | 'admin', email: string) => void;
}

type Role = 'user' | 'admin';

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<Role>('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    if (selectedRole === 'admin') {
      if (email === 'bhatipriyanshu365@gmail.com' && password === '641046Pb') {
        onLogin('admin', email);
      } else {
        setError('Invalid admin credentials. Access denied.');
      }
    } else {
      // For users, any non-empty credentials are fine for this mock setup.
      onLogin('user', email);
    }
  };

  const TabButton: React.FC<{ role: Role; label: string; icon: React.ReactNode }> = ({ role, label, icon }) => (
    <button
      type="button"
      onClick={() => {
        setSelectedRole(role);
        setError(null);
      }}
      className={`w-1/2 flex justify-center items-center gap-2 p-4 font-semibold border-b-4 transition-colors ${
        selectedRole === role
          ? 'border-amber-400 text-amber-400'
          : 'border-transparent text-gray-400 hover:text-white'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center p-4">
      <div className="text-center mb-10">
        <h1 className="text-5xl sm:text-6xl font-bold tracking-wider text-amber-400" style={{ fontFamily: 'Georgia, serif' }}>
          Moviezzade
        </h1>
        <p className="text-gray-400 mt-2">Your Gateway to Hindi Cinema</p>
      </div>

      <div className="w-full max-w-sm bg-gray-900 rounded-lg shadow-lg shadow-amber-500/10 overflow-hidden">
        <div className="flex">
          <TabButton role="user" label="User" icon={<UserIcon className="h-5 w-5" />} />
          <TabButton role="admin" label="Admin" icon={<ShieldCheckIcon className="h-5 w-5" />} />
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="relative">
             <span className="absolute inset-y-0 left-0 flex items-center pl-3">
               <MailIcon className="h-5 w-5 text-gray-400" />
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
              required
            />
          </div>
          <div className="relative">
             <span className="absolute inset-y-0 left-0 flex items-center pl-3">
               <LockIcon className="h-5 w-5 text-gray-400" />
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
              required
            />
          </div>
          
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 px-4 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400 transition-colors disabled:bg-gray-500"
          >
            Login as {selectedRole === 'admin' ? 'Admin' : 'User'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;