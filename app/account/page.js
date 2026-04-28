'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/utils/supabase'
import Link from 'next/link'

export default function AccountPage() {
  const [listings, setListings] = useState([])
  const [user, setUser] = useState(null)

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data?.user ?? null)
    }
    getUser()
  }, [])

  useEffect(() => {
    if (!user) return
    const fetchListings = async () => {
      const { data } = await supabase
        .from('listings')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
      setListings(data || [])
    }
    fetchListings()
  }, [user])

  if (!user) return <div className="p-4">Пожалуйста, войдите</div>

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Мои объявления</h1>
      <div className="space-y-3">
        {listings.map((item) => (
          <div key={item.id} className="border p-3 rounded flex justify-between items-center">
            <div>
              <Link href={`/listing/${item.id}`} className="font-semibold">{item.title}</Link>
              <span className="ml-2 text-sm text-gray-500">({item.status})</span>
            </div>
            <Button variant="destructive" onClick={async () => {
              await supabase.from('listings').delete().eq('id', item.id)
              setListings(prev => prev.filter(l => l.id !== item.id))
            }}>Удалить</Button>
          </div>
        ))}
      </div>
    </div>
  )
}