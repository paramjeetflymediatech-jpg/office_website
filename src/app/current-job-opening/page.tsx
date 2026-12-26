import React from 'react';
import { getCareers } from '@/app/actions/career';
import JobOpeningsClient from '@/components/JobOpeningsClient';

export const dynamic = 'force-dynamic';

export default async function CurrentJobOpeningPage() {
  const allCareers = await getCareers();
  const openJobs = allCareers.filter((j: any) => j.status !== 'CLOSED');

  return <JobOpeningsClient initialJobs={openJobs} />;
}
