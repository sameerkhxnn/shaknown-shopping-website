import ShopClient from '@/components/ShopClient';

interface ShopPageProps {
  searchParams?: {
    category?: string;
    filter?: string;
  };
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <ShopClient
      initialCategory={searchParams?.category}
      initialFilter={searchParams?.filter}
    />
  );
}
