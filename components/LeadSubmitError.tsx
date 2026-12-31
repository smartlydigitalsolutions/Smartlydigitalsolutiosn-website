import React from 'react';
import { LEAD_SUBMIT_ERROR } from '../lib/submitLead';

export default function LeadSubmitError({ dark = false }: { dark?: boolean }) {
  return (
    <p
      role="alert"
      className={
        dark
          ? 'rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200'
          : 'rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700'
      }
    >
      {LEAD_SUBMIT_ERROR}
    </p>
  );
}
