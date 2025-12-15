'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createUser } from '../action';

export default function CreateUser() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await createUser(form);
    router.push('/adminDashboard/users');
  };

  return (
     <main className="container mx-auto p-4 mt-8">
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4">ایجاد کاربر جدید</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="border p-2 w-full"
          placeholder="نام"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2 w-full"
          placeholder="ایمیل"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          className="border p-2 w-full"
          placeholder="رمز عبور"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          ایجاد
        </button>
      </form>
    </div>
    </main>
  );
}
