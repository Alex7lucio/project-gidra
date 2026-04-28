import { supabase } from '@/utils/supabase'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'

export default async function HomePage() {
  const { data: listings } = await supabase
    .from('listings')
    .select('id, title, price, location_city, created_at')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(20)

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-brand-500 mb-6">ОБЪЯВЛЕНИЕ ТАШКЕНТА</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {listings?.map((item) => (
          <Link href={`/listing/${item.id}`} key={item.id}>
            <Card className="hover:shadow-lg transition cursor-pointer">
              <CardContent className="p-4">
                <h2 className="text-lg font-semibold">{item.title}</h2>
                {item.price && <p className="text-brand-500 font-bold">{item.price} UZS</p>}
                <p className="text-sm text-gray-500">{item.location_city}</p>
                <p className="text-xs">{new Date(item.created_at).toLocaleDateString()}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}