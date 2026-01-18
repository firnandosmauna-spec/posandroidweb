import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users as UsersIcon, Shield, User } from 'lucide-react';

interface User {
  id: string;
  email: string;
  full_name: string | null;
  role: string;
  created_at: string;
}

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (data && !error) {
      setUsers(data);
    }
    setLoading(false);
  }

  return (
    <div className="p-12">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="font-syne text-5xl font-extrabold text-white mb-2">
            User Management
          </h1>
          <p className="text-[#8b92a8] font-manrope text-lg">
            {users.length} users
          </p>
        </div>
      </div>

      <Card className="bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#1a1d24] border-b border-[#4a4f5c]">
              <tr>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Email
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Full Name
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Role
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Created
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-[#8b92a8] font-manrope">
                    Loading users...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-[#8b92a8] font-manrope">
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-[#4a4f5c] hover:bg-[#1a1d24]/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-mono text-white">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 font-manrope text-[#8b92a8]">
                      {user.full_name || '-'}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant="outline"
                        className={`font-mono ${
                          user.role === 'admin'
                            ? 'border-[#00d9ff] text-[#00d9ff]'
                            : 'border-[#8b92a8] text-[#8b92a8]'
                        }`}
                      >
                        {user.role === 'admin' ? <Shield className="h-3 w-3 mr-1" /> : <User className="h-3 w-3 mr-1" />}
                        {user.role}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 font-mono text-[#8b92a8] text-sm">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
