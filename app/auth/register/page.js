'use client'

import { useState } from 'react'
import { supabase } from '@/utils/supabase'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleRegister = async (e) => {
    e.preventDefault()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name
        }
      }
    })
    if (error) {
      alert(error.message)
    } else {
      alert('Регистрация успешна! Проверьте почту (если требуется подтверждение)')
      router.push('/')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-4 shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold text-brand-500 mb-4">Регистрация</h1>
      <form onSubmit={handleRegister} className="space-y-4">
        <Input placeholder="Имя или название фирмы *" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input type="email" placeholder="E-mail *" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input type="password" placeholder="Пароль *" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <Button type="submit" className="w-full bg-brand-500 hover:bg-brand-700">Зарегистрироваться</Button>
      </form>
    </div>
  )
}