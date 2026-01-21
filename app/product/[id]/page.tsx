'use client';

import React, { use, useEffect, useState } from 'react';
import Navbar from '@/app/components/Navbar';
import Image from 'next/image';
import { Heart, ShoppingBag, ChevronLeft, Star, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { useCart } from '@/lib/hooks/useCart';
import { useWishlist } from '@/lib/hooks/useWishlist';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const supabase = createClient();

  useEffect(() => {
    async function fetchProduct() {
      const { data, error } = await supabase
        .from('products')
        .select('*, categories(name)')
        .eq('id', id)
        .single();
      
      if (data) setProduct(data);
      setLoading(false);
    }
    fetchProduct();
  }, [id, supabase]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4">Product not found</p>
        <Link href="/" className="text-black underline">Back to Catalog</Link>
      </div>
    );
  }

  const isFavorite = isInWishlist(product.id);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-black mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Catalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100">
            <Image
              src={product.image_url || ''}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col">
            <div className="mb-8">
              <p className="text-sm text-gray-500 uppercase tracking-widest mb-2">{product.categories?.name}</p>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-gray-500">(24 Reviews)</span>
              </div>
              <p className="text-2xl font-semibold text-gray-900">₹{Number(product.price).toLocaleString('en-IN')}</p>
            </div>

            <div className="prose prose-sm text-gray-600 mb-8">
              <p>{product.description}</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-100">
                <div>
                  <p className="text-xs text-gray-400 uppercase">Material</p>
                  <p className="text-sm font-medium">{product.material || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase">Dimensions</p>
                  <p className="text-sm font-medium">{product.dimensions || 'N/A'}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => addItem(product)}
                className="flex-1 bg-black text-white py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
              >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </button>
              <button 
                onClick={() => toggleWishlist(product)}
                className={`p-4 border rounded-full transition-colors ${
                  isFavorite 
                    ? 'bg-black border-black text-white' 
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
