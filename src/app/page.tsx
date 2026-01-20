"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';

export default function LandingPage() {
  const { login, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace('/dashboard');
    }
  }, [user, router]);

  const handleEnter = () => {
    login();
    router.push('/dashboard');
  };

  if (user) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-white flex flex-col items-center justify-center p-4">
      <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6">
        <Zap size={40} className="text-background" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Welcome to Intellizence</h1>
      <p className="text-lg text-muted-foreground mb-8 max-w-xl text-center">
        The all-in-one platform for real-time market intelligence and investment signals.
      </p>
      <Button onClick={handleEnter} size="lg" variant="primary">
        Enter Platform
      </Button>
    </div>
  );
}
