'use server';

import { addItem } from '@/src/lib/store';
import { Item } from '@/src/types';
import { revalidatePath } from 'next/cache';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { redirect } from 'next/navigation';

export async function createItemAction(formData: FormData) {
    const title = formData.get('title') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as any;
    const description = formData.get('description') as string;
    const sellerName = formData.get('sellerName') as string;
    const imageFile = formData.get('image') as File;

    let imageUrl = '';

    if (imageFile && imageFile.size > 0) {
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Create unique filename
        const filename = `${Date.now()}-${imageFile.name.replace(/\s/g, '-')}`;
        const path = join(process.cwd(), 'public', 'uploads', filename);

        await writeFile(path, buffer);
        imageUrl = `/uploads/${filename}`;
    } else {
        // Fallback image if no image uploaded
        imageUrl = 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?q=80&w=2070&auto=format&fit=crop';
    }

    const newItem: Item = {
        id: Date.now().toString(),
        title,
        price,
        category,
        description,
        imageUrl,
        sellerName,
        createdAt: new Date().toISOString(),
    };

    addItem(newItem);
    revalidatePath('/');
    redirect('/');
}
