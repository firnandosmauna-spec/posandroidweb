import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    
    try {
      await signIn(email, password);
      navigate('/admin');
    } catch (error: any) {
      toast.error(error.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a1d24] via-[#0d0f13] to-[#1a1d24] noise-texture p-6">
      <Card className="w-full max-w-md p-8 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c]">
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h1 className="font-syne text-4xl font-bold text-white tracking-tight">
              Admin Portal
            </h1>
            <p className="text-[#8b92a8] font-manrope">
              Sign in to access the control panel
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white font-manrope font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="bg-[#1a1d24] border-[#4a4f5c] text-white placeholder:text-[#8b92a8] focus:border-[#00d9ff] font-mono"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white font-manrope font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="bg-[#1a1d24] border-[#4a4f5c] text-white placeholder:text-[#8b92a8] focus:border-[#00d9ff] font-mono"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#00d9ff] hover:bg-[#00b8d4] text-black font-grotesk font-bold text-base h-12 transition-all duration-200 hover:scale-[1.02]"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
