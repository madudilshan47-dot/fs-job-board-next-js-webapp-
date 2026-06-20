"use client";

import { useState } from "react";
import { updateUserRoleAction, deleteUserAction } from "@/app/actions/admin";
import { Trash2, ShieldAlert } from "lucide-react";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: Date;
};

export default function UsersTable({ users, currentUserId }: { users: User[], currentUserId: string }) {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleRoleChange = async (userId: string, newRole: string) => {
    setLoadingId(userId);
    const res = await updateUserRoleAction(userId, newRole);
    setLoadingId(null);
    if (res.error) {
      alert(res.error);
    }
  };

  const handleDelete = async (userId: string) => {
    if (!confirm("Are you sure you want to delete this user? This action cannot be undone.")) return;
    setLoadingId(userId);
    const res = await deleteUserAction(userId);
    setLoadingId(null);
    if (res.error) {
      alert(res.error);
    }
  };

  return (
    <div className="bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden mt-8">
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-slate-400" />
          User Management
        </h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Joined Date</th>
              <th className="px-6 py-3 text-center">Role</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map(user => {
              const isCurrentUser = user.id === currentUserId;
              const isProcessing = loadingId === user.id;

              return (
                <tr key={user.id} className={`hover:bg-slate-50 transition-colors ${isProcessing ? 'opacity-50' : ''}`}>
                  <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold shrink-0">
                      {user.name.charAt(0)}
                    </div>
                    {user.name} {isCurrentUser && <span className="text-xs text-blue-500 font-normal">(You)</span>}
                  </td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-center">
                    <select
                      disabled={isCurrentUser || isProcessing}
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className="bg-slate-100 border border-slate-200 text-slate-700 text-xs rounded focus:ring-blue-500 focus:border-blue-500 block w-full p-1.5 disabled:opacity-50"
                    >
                      <option value="CANDIDATE">Candidate</option>
                      <option value="RECRUITER">Recruiter</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(user.id)}
                      disabled={isCurrentUser || isProcessing}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
                      title="Delete User"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {users.length === 0 && (
          <div className="p-8 text-center text-slate-500">No users found.</div>
        )}
      </div>
    </div>
  );
}
