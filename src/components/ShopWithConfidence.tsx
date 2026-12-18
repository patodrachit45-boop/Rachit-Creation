import { Ban, CreditCard, Award, Truck, Lock, Package } from 'lucide-react';
import type { SiteSettings } from '../lib/siteConfig';
import type { Product } from '../store';

interface ShopWithConfidenceProps {
  siteSettings: SiteSettings;
  product?: Product;
  className?: string;
}

export default function ShopWithConfidence({ siteSettings, product, className = '' }: ShopWithConfidenceProps) {
  const title = siteSettings.confidenceTitle || 'Shop with confidence';

  const items = [
    {
      key: 'item1',
      icon: Ban,
      label: product?.confidenceItem1?.trim() || siteSettings.confidenceItem1 || 'No Exchange, Return or Refund',
    },
    {
      key: 'item2',
      icon: CreditCard,
      label: product?.confidenceItem2?.trim() || siteSettings.confidenceItem2 || 'Order Dispatch After Full Payment',
    },
    {
      key: 'item3',
      icon: Award,
      label: product?.confidenceItem3?.trim() || siteSettings.confidenceItem3 || 'Top Brand',
    },
    {
      key: 'item4',
      icon: Truck,
      label: product?.confidenceItem4?.trim() || siteSettings.confidenceItem4 || 'Transportation Charges',
    },
    {
      key: 'item6',
      icon: Package,
      label: product?.confidenceItem6?.trim() || siteSettings.confidenceItem6 || 'Wholesale Price & Wholesale Product (No Retail)',
    },
    {
      key: 'item5',
      icon: Lock,
      label: product?.confidenceItem5?.trim() || siteSettings.confidenceItem5 || 'Secure Transaction',
    },
  ].filter((entry) => entry.label && entry.label.trim().length > 0);

  if (items.length === 0) return null;

  return (
    <div className={`bg-white border border-[#C5A059]/20 rounded-2xl p-5 sm:p-6 shadow-sm ${className}`}>
      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#3D3D3D] mb-4 pb-3 border-b border-[#C5A059]/10">
        {title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
        {items.map(({ key, icon: Icon, label }) => (
          <div key={key} className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#FCEEE9] text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
              <Icon className="w-4 h-4" />
            </div>
            <span className="text-xs sm:text-sm font-sans font-medium text-[#3D3D3D]/90 leading-snug self-center">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
