-- Development seed data. Do not run in production.

insert into leads (email, source, payload) values
  ('sample-lead@example.com', 'quote-calculator',
   '{"staff": 12, "servers": 1, "industry": "accounting", "painPoints": ["security", "slow-support"], "planId": "complete"}'),
  ('abandoned@example.com', 'checkout-started',
   '{"plan": "essentials", "users": 8}')
on conflict do nothing;

insert into outreach_items (source, external_id, url, title, body, author, channel, intent_score, intent_summary, pain_point, status) values
  ('reddit', 'seed_1', 'https://www.reddit.com/r/melbourne/comments/example1',
   'Recommendations for small business IT support in Melbourne?',
   'We are a 12-person accounting firm in Richmond and our current IT guy has stopped responding. Need someone reliable, ideally with security chops. Who do people use?',
   'u/example_user', 'r/melbourne', 92,
   'Actively seeking an MSP recommendation right now; incumbent has gone dark; security mentioned as a requirement.',
   'Unresponsive current provider', 'new'),
  ('reddit', 'seed_2', 'https://www.reddit.com/r/smallbusiness/comments/example2',
   'Do I really need managed IT for a 6 person office?',
   'Everything we use is cloud based. A local MSP quoted us $180/user/month which feels steep. Is this a rip off?',
   'u/example_user2', 'r/smallbusiness', 78,
   'Price-sensitive buyer evaluating managed IT; questioning value; open to being educated on fair pricing.',
   'Pricing confusion', 'new'),
  ('manual', 'seed_3', 'https://www.facebook.com/groups/example/posts/3',
   'Facebook group post: IT person recommendation wanted',
   'Posted in Melbourne Small Business Owners group: looking for an IT person for our physio clinic, 9 staff, two locations.',
   'Group member', 'Facebook: Melbourne Small Business Owners', 85,
   'Healthcare practice actively seeking IT support; multi-site; strong plan fit for Secure Plus.',
   'No current provider', 'new')
on conflict do nothing;
