import { Lead, LeadSchema } from "../entities/Lead";

export interface ILeadService {
  create(input: unknown): Promise<{ ok: true } | { ok: false; error: string }>;
}

export class LeadService implements ILeadService {
  constructor(
    private readonly transport: { send: (lead: Lead) => Promise<void> }
  ) {}

  async create(
    input: unknown
  ): Promise<{ ok: true } | { ok: false; error: string }> {
    const parsed = LeadSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false as const, error: "Invalid lead" };
    }
    await this.transport.send(parsed.data);
    return { ok: true as const };
  }
}
