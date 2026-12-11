import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import stripe from "../../../config/stripe";

type LineItem = {
  price_data: {
    currency: string;
    product_data: {
      name: string;
    };
    unit_amount: number; // Price in cents
  };
  quantity: number;
};

export async function POST(req: NextRequest, res: NextResponse) {
  const headersList = headers();
  const itemDetails = await req.json();

  console.log({ itemDetails });
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: itemDetails.line_items.map((item: LineItem) => ({
        price_data: {
          currency: item.price_data.currency,
          product_data: {
            name: item.price_data.product_data.name,
          },
          unit_amount: item.price_data.unit_amount, // Price in cents
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      success_url: `${headersList.get("origin")}/thank-you`,
      cancel_url: `${headersList.get("origin")}/`,
    });

    return NextResponse.json({ sessionId: session.id });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { error: "Error creating checkout session" },
      { status: 500 },
    );
  }
}
