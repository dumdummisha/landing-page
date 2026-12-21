// The hero and interactive demo share this fictional checkout thread.
export const EMMA = { initials: 'EW', name: 'Emma Wong', avatar: '/emma-wong.jpg' }
export const CHANNEL = '# checkout'
export const REQUEST =
  'I applied a $20 gift card to a $35 order as a guest, and the credit card form disappeared. How do I finish the checkout?'
export const REPORT =
  'Emma, the fix is live on dev. I tried your order again and the credit card form is back. Can you pass SHOP-142 to QA to test the $15 payment?'

export const WORK = [
  {
    role: 'Two researchers',
    finding:
      "One worker repeats Emma's order. Another finds the bug in the code: checkout hides the credit card form as soon as you use a gift card, even if you still owe money.",
    result: 'Reproduced as a guest',
    artifact: 'Guest checkout · Before the fix',
    rows: [
      ['Order', '$35'],
      ['Gift card', '−$20'],
      ['Left to pay', '$15'],
      ['Credit card form', 'Missing'],
    ],
  },
  {
    role: 'Ticket writer',
    finding:
      'The writer files SHOP-142 in Jira. A second AI reviews the plan and asks for a test where the gift card covers the whole order.',
    result: 'SHOP-142 · Plan reviewed',
    artifact: 'Jira · SHOP-142',
    rows: [
      ['Bug', 'Guests can’t pay the balance'],
      ['Balance due', 'Show credit card form'],
      ['Paid in full', 'Hide credit card form'],
    ],
  },
  {
    role: 'Implementer',
    finding:
      'On a new branch, the implementer changes the form to check the balance, adds tests and opens pull request #88.',
    result: 'PR #88 · Tests passed',
    artifact: 'Pull request #88 · Checkout tests',
    rows: [
      ['$20 gift card', '$15 due · Pass'],
      ['$35 gift card', '$0 due · Pass'],
      ['No gift card', '$35 due · Pass'],
    ],
  },
  {
    role: 'Code reviewer',
    finding:
      'What if Emma removes the gift card? A separate reviewer checks that she can still pay the full $35 and approves the change.',
    result: 'PR #88 · Approved',
    artifact: 'Review · Remove the gift card',
    rows: [
      ['Before removal', 'Pay $15'],
      ['After removal', 'Pay $35'],
      ['Credit card form', 'Still visible'],
    ],
  },
  {
    role: 'Coordinator',
    finding:
      'The automated checks pass. The coordinator merges #88 and watches the fix go live on the test site. Customers still see the old checkout.',
    result: 'CI passed · Deployed to dev',
    artifact: 'Deployment · PR #88',
    rows: [
      ['Automated checks', 'Passed'],
      ['Merge', 'Complete'],
      ['Test site', 'Updated'],
      ['Production', 'Unchanged'],
    ],
  },
  {
    role: 'Deployment checker',
    finding:
      "A worker repeats Emma's order on the test site and confirms the credit card form appears with $15 left to pay.",
    result: 'Ready for QA',
    artifact: 'Test site · After the fix',
    rows: [
      ['Left to pay', '$15'],
      ['Credit card form', 'Visible'],
      ['Ticket', 'SHOP-142'],
    ],
  },
]
