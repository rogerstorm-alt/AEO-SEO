export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  const { name, email, website, notes, gaps, company } = req.body || {};
  if (company) return res.status(200).json({ ok: true }); // spam trap
  if (!name || !email) return res.status(400).json({ ok: false });

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'AI by Storm Website <website@direct.aibystorm.com>',
      to: ['rogerstorm@aibystorm.com'],
      reply_to: String(email),
      subject: `Visibility review request: ${String(name).slice(0, 80)}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Website: ${website || '-'}`,
        `Focus areas: ${Array.isArray(gaps) && gaps.length ? gaps.join(', ').toUpperCase() : '-'}`,
        `Notes: ${notes || '-'}`,
      ].join('\n'),
    }),
  });

  return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
}
