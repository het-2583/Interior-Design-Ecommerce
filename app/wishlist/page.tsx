'use client';

import React from 'react';
import Navbar from '@/app/components/Navbar';
import ProductCard from '@/app/components/ProductCard';
import { Heart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useWishlist } from '@/lib/hooks/useWishlist';

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-4 mb-12">
          <Link href="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-3xl font-serif font-bold">My Wishlist</h1>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-gray-300" />
            </div>
            <h2 className="text-xl font-medium text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-8">Save your favorite pieces to view them later.</p>
            <Link 
              href="/"
              className="inline-flex bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlist.map((product) => (
              <ProductCard 
                key={product.id} 
                product={{
                  ...product,
                  image: product.image_url || ''
                } as any} 
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
