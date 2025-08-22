import dbConnect from '@/lib/dbConnect';
import { ObjectId } from 'mongodb';
import Image from 'next/image';
import React from 'react';

// Force dynamic rendering to avoid build-time issues
export const dynamic = 'force-dynamic';

export default async function ProductDetailsPage({ params }) {
    let data = null;
    
    try {
        const p = await params;
        const productCollection = await dbConnect('products');
        data = await productCollection.findOne({ _id: new ObjectId(p.id) });
        
        if (!data) {
            return (
                <div className="container mx-auto px-6 py-12">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
                        <p className="text-gray-600">The product you're looking for doesn't exist.</p>
                    </div>
                </div>
            );
        }
    } catch (error) {
        console.error('Error fetching product:', error);
        return (
            <div className="container mx-auto px-6 py-12">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Error Loading Product</h2>
                    <p className="text-gray-600">There was an error loading the product details.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure className="px-10 pt-10">
                    <Image src={data.img} width={314} height={208} alt={data.title || 'Product image'}></Image>
                </figure>
                <div className="card-body items-center text-center">
                    <h2 className="card-title">{data.title}</h2>
                    <p>Price : {data.price}</p>
                    <p> {data.description}</p>
                </div>
            </div>
        </div>
    );
}



