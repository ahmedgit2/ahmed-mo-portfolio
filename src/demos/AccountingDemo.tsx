import { useTranslation } from 'react-i18next';
import DemoPanel from '../sharedComponents/DemoPanel';
import BridgeLog from '../sharedComponents/BridgeLog';
import CodeTabs from '../sharedComponents/CodeTabs';
import { useStagedLog, type LogLine } from '../sharedComponents/useStagedLog';

export default function AccountingDemo() {
  const { t } = useTranslation();
  const { lines, run } = useStagedLog(500);

  const STEPS: LogLine[] = [
    { text: t('demoUI.accounting.step1'), kind: 'cur' },
    { text: t('demoUI.accounting.step2'), kind: 'cur' },
    { text: t('demoUI.accounting.step3'), kind: 'cur' },
    { text: t('demoUI.accounting.step4'), kind: 'cur' },
    { text: t('demoUI.accounting.step5'), kind: 'ok' },
  ];

  return (
    <DemoPanel desc={t('demoText.accounting.desc')} note={t('demoText.accounting.note')}>
      <div className="demo-box">
        <button className="btn btn-primary" style={{ padding: '9px 16px', marginBottom: 14 }} onClick={() => run(STEPS)}>{t('demoUI.accounting.runButton')}</button>
        <BridgeLog lines={lines} placeholder={t('demoUI.accounting.placeholder')} minHeight={STEPS.length * 23} />
      </div>
      <CodeTabs
        files={[
          {
            name: 'journal.ts',
            code: `// Money is integer minor units (114000 = 1,140.00) — 0.1 + 0.2 never happens
type Line = { account: string; debit: number; credit: number };

export function postEntry(lines: Line[]) {
  const debit = lines.reduce((s, l) => s + l.debit, 0);
  const credit = lines.reduce((s, l) => s + l.credit, 0);
  if (debit !== credit) throw new UnbalancedEntryError(debit, credit);
  return { lines, postedAt: Date.now() }; // only balanced entries ever exist
}

postEntry([
  { account: 'AccountsReceivable', debit: 114000, credit: 0 },
  { account: 'SalesRevenue',       debit: 0,      credit: 100000 },
  { account: 'VatPayable',         debit: 0,      credit: 14000 },
]);`,
          },
          {
            name: 'journal.sql',
            code: `-- The database enforces the same rule, so no other writer can break it
CREATE TABLE JournalEntry (
  Id        INT IDENTITY PRIMARY KEY,
  PostedAt  DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  BranchId  INT NOT NULL        -- multi-branch: every entry belongs to a branch
);

CREATE TABLE JournalLine (
  EntryId   INT NOT NULL REFERENCES JournalEntry(Id),
  Account   VARCHAR(40) NOT NULL,
  Debit     BIGINT NOT NULL DEFAULT 0 CHECK (Debit  >= 0),
  Credit    BIGINT NOT NULL DEFAULT 0 CHECK (Credit >= 0),
  CHECK (NOT (Debit > 0 AND Credit > 0))
);

-- post-time check, inside the same transaction as the insert:
-- IF (SELECT SUM(Debit) - SUM(Credit) FROM JournalLine WHERE EntryId = @id) <> 0
--   THROW 50001, 'Entry does not balance', 1;`,
          },
          {
            name: 'journal.test.ts',
            code: `it('rejects an entry where debits and credits differ', () => {
  expect(() =>
    postEntry([
      { account: 'AccountsReceivable', debit: 114000, credit: 0 },
      { account: 'SalesRevenue',       debit: 0,      credit: 100000 },
    ]),
  ).toThrow(UnbalancedEntryError); // forgot the VAT line — caught immediately
});

it('keeps exact cents, no float drift', () => {
  const vat = Math.round(100000 * 0.14); // integer arithmetic only
  expect(vat).toBe(14000);
});`,
          },
        ]}
      />
    </DemoPanel>
  );
}
