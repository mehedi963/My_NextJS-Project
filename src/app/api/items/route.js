import dbConnect from "@/lib/dbConnect"

export async function GET(req) {
  try {
    const collection = await dbConnect('products')
    const data = await collection.find().toArray()
    return Response.json(data, { 
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      }
    })
  } catch (error) {
    console.error('Database error:', error);
    return Response.json(
      { error: 'Failed to fetch products' }, 
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        }
      }
    )
  }
}

export async function POST(req) {
  try {
    const postData = await req.json()
    const collection = await dbConnect('products')
    const result = await collection.insertOne(postData)
    return Response.json(result, {
      status: 201,
      headers: {
        'Content-Type': 'application/json',
      }
    })
  } catch (error) {
    console.error('Database error:', error);
    return Response.json(
      { error: 'Failed to create product' }, 
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        }
      }
    )
  }
}