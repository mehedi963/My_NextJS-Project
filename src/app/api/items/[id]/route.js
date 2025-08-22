import dbConnect from "@/lib/dbConnect"
import { ObjectId } from "mongodb"

export async function GET(req, {params}) {
  try {
    const p = await params
    const collection = await dbConnect('products')
    const data = await collection.findOne({_id : new ObjectId(p.id)})
    
    if (!data) {
      return Response.json(
        { error: 'Product not found' }, 
        { 
          status: 404,
          headers: {
            'Content-Type': 'application/json',
          }
        }
      )
    }
    
    return Response.json(data, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      }
    })
  } catch (error) {
    console.error('Database error:', error);
    return Response.json(
      { error: 'Failed to fetch product' }, 
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        }
      }
    )
  }
}
