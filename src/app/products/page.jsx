import dbConnect from '@/lib/dbConnect';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

// Force dynamic rendering to avoid build-time issues
export const dynamic = 'force-dynamic';

export default async function ProductsSection(props) {
    let data = [];
    
    try {
        // Check if API URL is available
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) {
            console.warn('NEXT_PUBLIC_API_URL is not set, skipping API call');
            data = [];
        } else {
            const res = await fetch(`${apiUrl}/api/items`, {
                cache: 'no-store' // Disable caching to ensure fresh data
            });
            
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            
            const contentType = res.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                throw new Error('Response is not JSON');
            }
            
            data = await res.json();
        }
    } catch (error) {
        console.error('Error fetching products:', error);
        // Return empty array if API fails, so the page still renders
        data = [];
    }

    // If no data, show a message
    if (!data || data.length === 0) {
        return (
            <div className="container mx-auto py-10">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">No Products Available</h2>
                    <p className="text-gray-600">Please check back later or contact support if this issue persists.</p>
                </div>
            </div>
        );
    }

    return (
    <div className='grid grid-cols-12 container mx-auto'>
        {data.map((item) => {
            return (
                <div className='col-span-1 md:col-span-6 lg:col-span-4' key={item._id}>

                    <div className="card bg-base-100 w-96 shadow-sm">
                        <figure className="px-10 pt-10">
                            <Image src={item.img} width={314} height={208} alt={item.title || 'Product image'}></Image>
                        </figure>
                        <div className="card-body items-center text-center">
                            <h2 className="card-title">{item.title}</h2>
                            <p>Price : {item.price}</p>
                            <div className="card-actions">
                                <Link href={`/products/${item._id}`}><button className="btn btn-primary">View details</button></Link>
                            </div>
                        </div>
                    </div>
                </div>
            )
        })}
    </div>
    
);

}
