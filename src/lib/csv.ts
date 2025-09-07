export function buildCSV(testcases: any[]) {
  const headers = [
    'ID','Title','Description','Creation date','Module','Passed','Priority','Expected result','Status','Steps','Attachments'
  ];
  const rows = testcases.map(tc => [
    tc.id, tc.title, tc.description, tc.creation_date, tc.module, tc.passed, tc.priority, tc.expected_result, tc.status,
    Array.isArray(tc.steps) ? tc.steps.join(' | ') : tc.steps,
    Array.isArray(tc.attachments) ? tc.attachments.map((a: any) => a.name).join(' | ') : tc.attachments
  ]);
  let csv = '\uFEFF' + headers.join(',') + '\n' + rows.map(r => r.map(x => `"${x}"`).join(',')).join('\n');
  return csv;
}
