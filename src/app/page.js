import React from 'react'
import Hero from './components/Hero/Hero'
import ProductGrid from './components/ProductGrid/ProductGrid';

export default function Page() {
  return (
    <div style={{ padding: '0 40px' }}>
      <Hero />
      <ProductGrid />
    </div>
  )
}
