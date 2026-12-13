'use client';

import React, { useState } from 'react';
import {
  BIKE_MODELS,
  SERVICE_HUBS,
  type BikeModel,
  type ColorSwatch,
} from '@/lib/fourways-data';
import { type CartItem } from '@/lib/fourways-logic';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ModelsSection } from '@/components/ModelsSection';
import { FeaturesUseCasesSection } from '@/components/FeaturesUseCasesSection';
import { ServiceAndMapSection } from '@/components/ServiceAndMapSection';
import { PerformanceAndStoriesSection } from '@/components/PerformanceAndStoriesSection';
import { FaqAndContactSection } from '@/components/FaqAndContactSection';
import { ModalsAndDrawers } from '@/components/ModalsAndDrawers';
import { FooterAndBackToTop } from '@/components/FooterAndBackToTop';

export default function HomePage() {
  const [selectedModelId, setSelectedModelId] = useState(BIKE_MODELS[0].id);
  const [selectedHubId, setSelectedHubId] = useState(SERVICE_HUBS[0].id);
  const [formMode, setFormMode] = useState<'test-ride' | 'contact'>('test-ride');

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [inspectModel, setInspectModel] = useState<BikeModel | null>(null);

  const handleAddToCart = (model: BikeModel, swatch: ColorSwatch) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.modelId === model.id && item.swatchId === swatch.id
      );
      if (existing) {
        return prev.map((item) =>
          item.modelId === model.id && item.swatchId === swatch.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          modelId: model.id,
          modelName: model.fullName,
          swatchId: swatch.id,
          swatchName: swatch.name,
          unitPrice: model.price,
          quantity: 1,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (modelId: string, swatchId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.modelId === modelId && item.swatchId === swatchId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (modelId: string, swatchId: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.modelId === modelId && item.swatchId === swatchId)
      )
    );
  };

  const handleBookAtHub = (hubId: string) => {
    setSelectedHubId(hubId);
    setFormMode('test-ride');
    const el = document.getElementById('test-ride');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <SmoothScrollProvider>
      <Navbar
        cartCount={cartCount}
        onSelectModel={setSelectedModelId}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroSection
          onSelectModel={setSelectedModelId}
          onOpenPromo={() => setAccountOpen(true)}
        />

        <ModelsSection
          selectedModelId={selectedModelId}
          onSelectModel={setSelectedModelId}
          onAddToCart={handleAddToCart}
          onInspectModel={setInspectModel}
        />

        <FeaturesUseCasesSection />

        <ServiceAndMapSection
          selectedHubId={selectedHubId}
          onSelectHub={setSelectedHubId}
          onBookAtHub={handleBookAtHub}
        />

        <PerformanceAndStoriesSection />

        <FaqAndContactSection
          selectedModelId={selectedModelId}
          selectedHubId={selectedHubId}
          preferredFormMode={formMode}
          onChangeFormMode={setFormMode}
        />
      </main>

      <FooterAndBackToTop />

      <ModalsAndDrawers
        cartItems={cartItems}
        promoCode={promoCode}
        onChangePromoCode={setPromoCode}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        cartOpen={cartOpen}
        onCloseCart={() => setCartOpen(false)}
        searchOpen={searchOpen}
        onCloseSearch={() => setSearchOpen(false)}
        accountOpen={accountOpen}
        onCloseAccount={() => setAccountOpen(false)}
        inspectModel={inspectModel}
        onCloseInspectModel={() => setInspectModel(null)}
        onPickModelFromSearch={setSelectedModelId}
        onAddModelDefault={(model) => handleAddToCart(model, model.swatches[0])}
      />
    </SmoothScrollProvider>
  );
}
