import { NextRequest, NextResponse } from 'next/server';

// In-memory store for POs (in production, use a database)
const purchaseOrders: Array<{
  id: string;
  data: unknown;
  received_at: string;
}> = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const poRecord = {
      id: `po-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      data: body,
      received_at: new Date().toISOString(),
    };
    
    purchaseOrders.unshift(poRecord);
    
    // Keep only last 100 POs in memory
    if (purchaseOrders.length > 100) {
      purchaseOrders.pop();
    }

    return NextResponse.json({
      success: true,
      message: 'Purchase order received',
      id: poRecord.id,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON payload' },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    count: purchaseOrders.length,
    data: purchaseOrders,
  });
}
