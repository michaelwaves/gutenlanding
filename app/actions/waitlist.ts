"use server";

import { db } from "@/lib/db";

interface WaitlistFormData {
  email: string;
  companyHeadcount: string;
  useCases: string[];
  otherDetails: string;
}

export async function submitWaitlist(data: WaitlistFormData) {
  await db.insertInto("waitlist").values({
    email: data.email,
    company_headcount: data.companyHeadcount,
    use_cases: data.useCases,
    other_details: data.otherDetails,
  }).execute();

  return { success: true };
}
