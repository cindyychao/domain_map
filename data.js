// Mock data. The bank, its markets and every status here are invented.
//
// status: one letter per market, in the order of MARKETS
//   S shared across markets, V local vendor, B being built, P planned, N nothing yet
// twice:  markets (0 to 3) where two systems do the same job
// needs:  domains this one relies on directly
const MARKETS = ['Market A', 'Market B', 'Market C', 'Market D'];
const STATUS = { S: 'Shared', V: 'Local vendor', B: 'Being built', P: 'Planned', N: 'Nothing yet' };

const BANDS = [
  { name: 'Channel', domains: [
    { name: 'Branch counter', what: 'Staff serve customers in person.', status: 'VSVS', twice: [], needs: ['Customer records', 'Deposits', 'Remittances'] },
    { name: 'Web banking', what: 'Customers bank in a browser.', status: 'BSVS', twice: [0], needs: ['Identity check', 'Deposits', 'Remittances', 'Trade finance'] },
    { name: 'Mobile app', what: 'Customers bank on a phone.', status: 'BSPB', twice: [3], needs: ['Identity check', 'Deposits', 'Remittances'] },
    { name: 'Partner API', what: 'Other companies connect to the bank.', status: 'NSNP', twice: [], needs: ['Access control', 'Payments processing'] }
  ] },
  { name: 'Service', domains: [
    { name: 'Onboarding', what: 'New customers open an account.', status: 'BSVS', twice: [0], needs: ['Customer records', 'Screening', 'Identity check'] },
    { name: 'Customer records', what: 'One record of who each customer is.', status: 'SSVS', twice: [2], needs: ['Access control'] },
    { name: 'Identity check', what: 'Confirms a customer is who they say.', status: 'VSPS', twice: [], needs: ['Customer records'] },
    { name: 'Screening', what: 'Checks names and payments for financial crime.', status: 'SSVS', twice: [1], needs: ['Customer records'] },
    { name: 'Sales tracking', what: 'Leads, visits and follow-ups.', status: 'NBNB', twice: [], needs: ['Customer records'] }
  ] },
  { name: 'Product', domains: [
    { name: 'Deposits', what: 'Current, savings and time deposits.', status: 'SSVS', twice: [], needs: ['Customer records', 'Finance ledger'] },
    { name: 'Remittances', what: 'Money sent to other banks and countries.', status: 'VSVS', twice: [2], needs: ['Screening', 'Payments processing', 'Foreign exchange'] },
    { name: 'Corporate loans', what: 'Lending to companies.', status: 'SSVS', twice: [], needs: ['Credit limits', 'Collateral', 'Finance ledger'] },
    { name: 'Trade finance', what: 'Letters of credit, import and export finance.', status: 'VSNS', twice: [], needs: ['Screening', 'Credit limits'] },
    { name: 'Foreign exchange', what: 'Quotes, trades and settles currency.', status: 'VSPS', twice: [], needs: ['Credit limits', 'Finance ledger'] },
    { name: 'Payroll', what: 'Pays a company\'s staff in bulk.', status: 'NBNS', twice: [1], needs: ['Deposits', 'Payments processing'] }
  ] },
  { name: 'Operations', domains: [
    { name: 'Payments processing', what: 'Routes, clears and settles payments.', status: 'VSVS', twice: [0], needs: ['Finance ledger'] },
    { name: 'Credit limits', what: 'How much each customer can borrow.', status: 'SSPS', twice: [], needs: ['Customer records'] },
    { name: 'Collateral', what: 'Assets pledged against loans.', status: 'NSNV', twice: [], needs: ['Credit limits'] },
    { name: 'Regulatory reports', what: 'Regular filings to the regulator.', status: 'BSVV', twice: [0, 3], needs: ['Data warehouse', 'Finance ledger'] },
    { name: 'Reconciliation', what: 'Finds and fixes records that don\'t match.', status: 'PSNS', twice: [], needs: ['Payments processing', 'Finance ledger'] }
  ] },
  { name: 'Enterprise', domains: [
    { name: 'Finance ledger', what: 'The bank\'s own books.', status: 'SSVS', twice: [], needs: ['Access control'] },
    { name: 'Data warehouse', what: 'Combined data for analysis and reports.', status: 'PSNS', twice: [], needs: ['Finance ledger', 'Customer records'] },
    { name: 'Access control', what: 'Decides who can use which system.', status: 'SSVS', twice: [], needs: [] },
    { name: 'Staff records', what: 'Employees, leave and training.', status: 'VVVV', twice: [], needs: ['Access control'] }
  ] }
];
