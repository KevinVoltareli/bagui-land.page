import { NextRequest, NextResponse } from "next/server";
import { LeadService } from "@/domain/services/LeadService";

const transport = {
  send: async (lead: any) => {
    /* enviar para CRM/Email/Webhook */
  },
};
const service = new LeadService(transport);

export async function POST(req: NextRequest) {
  const body = await req.json();
  const res = await service.create(body);
  if (!res.ok) return NextResponse.json(res, { status: 400 });
  return NextResponse.json(res);
}
