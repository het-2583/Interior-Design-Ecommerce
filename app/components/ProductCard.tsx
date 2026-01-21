'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/lib/hooks/useWishlist';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isFavorite = isInWishlist(product.id);

  return (
    <div className="group relative bg-white rounded-xl overflow-hidden transition-all hover:shadow-lg border border-gray-100">
      <Link href={`/product/${product.id}`}>
        <div className="aspect-[4/5] relative overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <button 
            className={`absolute top-3 right-3 p-2 rounded-full transition-all backdrop-blur-sm ${
              isFavorite 
                ? 'bg-black text-white opacity-100' 
                : 'bg-white/80 text-gray-600 opacity-0 group-hover:opacity-100 hover:bg-white'
            }`}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
            }}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>
        <div className="p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{product.category}</p>
          <h3 className="text-sm font-medium text-gray-900 mb-1">{product.name}</h3>
          <p className="text-lg font-semibold text-gray-900">₹{product.price.toLocaleString('en-IN')}</p>
        </div>
      </Link>
    </div>
  );
}
