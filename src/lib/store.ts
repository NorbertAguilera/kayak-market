import { Item } from '../types';

// Initial mock data
let items: Item[] = [
    {
        id: '1',
        title: 'Nelo 560 - Carbon Kevlar',
        description: 'Surfski de competició en perfecte estat. Molt ràpid i estable per a nivell intermig-avançat. Inclou funda original.',
        price: 1850,
        imageUrl: 'https://images.unsplash.com/photo-1564673983419-7564d607412e?q=80&w=2070&auto=format&fit=crop',
        sellerName: 'Marc R.',
        category: 'kayak',
        createdAt: new Date().toISOString(),
    },
    {
        id: '2',
        title: 'Pala Bracsa IV Min',
        description: 'Pala de fibra de carboni, desmuntable i ajustable. Ideal per a marató i sprint.',
        price: 220,
        imageUrl: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?q=80&w=2070&auto=format&fit=crop',
        sellerName: 'Laia S.',
        category: 'pala',
        createdAt: new Date().toISOString(),
    }
];

export const getItems = () => items;

export const addItem = (item: Item) => {
    items = [item, ...items];
    return item;
};
