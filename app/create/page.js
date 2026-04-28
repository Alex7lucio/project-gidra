'use client'

import { useState } from 'react'
import { supabase } from '@/utils/supabase'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export default function CreatePage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { alert('Войдите'); return; }
    const { error } = await supabase.from('listings').insert({
      title,
      description,
      price: price || null,
      user_id: user.id,
      status: 'pending', // на модерацию
    })
    if (error) alert(error.message)
    else {
      alert('Объявление отправлено на модерацию!')
      router.push('/')
    }
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 p-4">
      <h1 className="text-2xl font-bold mb-4">Подать объявление</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input placeholder="Заголовок *" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <Textarea placeholder="Подробное описание *" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <Input type="number" placeholder="Цена (UZS)" value={price} onChange={(e) => setPrice(e.target.value)} />
        <Button type="submit" className="bg-brand-500 hover:bg-brand-700">Опубликовать</Button>
      </form>
    </div>
  )
}