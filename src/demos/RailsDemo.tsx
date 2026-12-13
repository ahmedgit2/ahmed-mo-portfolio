import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import DemoPanel from '../sharedComponents/DemoPanel';
import CodeTabs from '../sharedComponents/CodeTabs';

// Promo codes on a Rails API, simulated client-side. Money is integer cents,
// the server is the only place prices are computed, and checkout re-checks
// the code inside a locked transaction.
type Promo = { code: string; kind: 'percent' | 'fixed'; amount: number; active: boolean; expired: boolean };
type Line = { text: string; kind: 'cur' | 'ok' | 'err' | 'dim' };

const SUBTOTAL = 4800; // 2 × 18.00 + 1 × 12.00
const SEED: Promo[] = [
  { code: 'WELCOME10', kind: 'percent', amount: 10, active: true, expired: false },
  { code: 'TAKE5', kind: 'fixed', amount: 500, active: true, expired: false },
  { code: 'SPRING', kind: 'percent', amount: 20, active: true, expired: true },
  { code: 'RETIRED', kind: 'fixed', amount: 1000, active: false, expired: false },
];

const money = (cents: number) => (cents / 100).toFixed(2);
const discountFor = (p: Promo) => Math.min(p.kind === 'percent' ? Math.round((SUBTOTAL * p.amount) / 100) : p.amount, SUBTOTAL);
const rejection = (p: Promo) => (!p.active ? 'inactive' : p.expired ? 'expired' : null);

export default function RailsDemo() {
  const { t } = useTranslation();
  const [codes, setCodes] = useState<Promo[]>(SEED);
  const [applied, setApplied] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [log, setLog] = useState<Line[]>([]);
  const [orderNo, setOrderNo] = useState(1001);

  const promo = codes.find((c) => c.code === applied) ?? null;
  const discount = promo ? discountFor(promo) : 0;
  const push = (...lines: Line[]) => setLog((prev) => [...prev, ...lines].slice(-14));

  function apply(raw: string) {
    const code = raw.trim().toUpperCase();
    if (!code) return;
    const req: Line = { text: `→ POST /api/cart/promo_code {"code":"${code}"}`, kind: 'cur' };
    const found = codes.find((c) => c.code === code);
    if (!found) return push(req, { text: `✗ 404 {"error":"${t('demoUI.rails.reasons.unknown')}"}`, kind: 'err' });
    const reason = rejection(found);
    if (reason) return push(req, { text: `✗ 422 {"error":"${t(`demoUI.rails.reasons.${reason}`)}"}`, kind: 'err' });
    const replaced = applied && applied !== code ? ` · ${t('demoUI.rails.replaced', { code: applied })}` : '';
    setApplied(code);
    push(req, { text: `✓ 200 {"subtotal":${SUBTOTAL},"discount":${discountFor(found)},"total":${SUBTOTAL - discountFor(found)}}${replaced}`, kind: 'ok' });
    setInput('');
  }

  function remove() {
    setApplied(null);
    push({ text: '→ DELETE /api/cart/promo_code', kind: 'cur' }, { text: `✓ 200 {"discount":0,"total":${SUBTOTAL}}`, kind: 'ok' });
  }

  function switchOff() {
    if (!applied) return;
    setCodes((prev) => prev.map((c) => (c.code === applied ? { ...c, active: false } : c)));
    push({ text: `• ${t('demoUI.rails.switchedOff', { code: applied })}`, kind: 'dim' });
  }

  function checkout() {
    const steps: Line[] = [
      { text: '→ POST /api/checkout', kind: 'cur' },
      { text: '  BEGIN · cart.lock!  (SELECT … FOR UPDATE)', kind: 'dim' },
    ];
    if (promo) {
      const reason = rejection(promo);
      steps.push({ text: `  ${t('demoUI.rails.recheck', { code: promo.code })}`, kind: 'dim' });
      if (reason) {
        steps.push({ text: '  ROLLBACK', kind: 'dim' }, { text: `✗ 422 {"error":"${t(`demoUI.rails.reasons.${reason}`)}"} — ${t('demoUI.rails.noOrder')}`, kind: 'err' });
        setApplied(null);
        return push(...steps);
      }
    }
    steps.push(
      { text: `  INSERT orders (subtotal ${SUBTOTAL}, discount ${discount}, total ${SUBTOTAL - discount}${promo ? `, promo "${promo.code}"` : ''})`, kind: 'dim' },
      { text: '  COMMIT', kind: 'dim' },
      { text: `✓ 201 ${t('demoUI.rails.orderCreated', { no: orderNo, total: money(SUBTOTAL - discount) })}`, kind: 'ok' },
    );
    setOrderNo((n) => n + 1);
    setApplied(null);
    push(...steps);
  }

  return (
    <DemoPanel desc={t('demoText.rails.desc')} note={t('demoText.rails.note')}>
      <div className="demo-box">
        <div className="promo-cart">
          <div><span>{t('demoUI.rails.item1')}</span><span>36.00</span></div>
          <div><span>{t('demoUI.rails.item2')}</span><span>12.00</span></div>
          <div className="promo-sum"><span>{t('demoUI.rails.subtotal')}</span><span>{money(SUBTOTAL)}</span></div>
          {promo && (
            <div className="promo-discount">
              <span>{t('demoUI.rails.discount')} · {promo.code}</span><span>−{money(discount)}</span>
            </div>
          )}
          <div className="promo-total"><span>{t('demoUI.rails.total')}</span><span>{money(SUBTOTAL - discount)}</span></div>
        </div>

        <div className="demo-label">{t('demoUI.rails.tryCode')}</div>
        <div className="demo-chips">
          {codes.map((c) => (
            <button key={c.code} className={'demo-chip' + (applied === c.code ? ' on' : '')} onClick={() => apply(c.code)}>
              {c.code}
            </button>
          ))}
        </div>
        <form className="kv-row" onSubmit={(e) => { e.preventDefault(); apply(input); }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={t('demoUI.rails.inputPlaceholder')} aria-label={t('demoUI.rails.inputPlaceholder')} />
          <button className="btn btn-ghost" type="submit">{t('demoUI.rails.apply')}</button>
        </form>

        <div className="demo-actions">
          <button className="btn btn-primary" onClick={checkout}>{t('demoUI.rails.checkout')}</button>
          {applied && <button className="demo-link-btn" onClick={remove}>{t('demoUI.rails.remove')}</button>}
          {applied && <button className="demo-link-btn" onClick={switchOff}>{t('demoUI.rails.switchOff')}</button>}
        </div>

        <div className="bridge-log of-log" aria-live="polite">
          {log.length === 0 && t('demoUI.rails.placeholder')}
          {log.map((l, i) => (
            <div key={i} className={l.kind}>{l.text}</div>
          ))}
        </div>
      </div>
      <CodeTabs
        files={[
          {
            name: 'app/models/promo_code.rb',
            code: `class PromoCode < ApplicationRecord
  # percent: amount is 1..100 · fixed: amount is cents
  enum :kind, { percent: "percent", fixed: "fixed" }, validate: true

  before_validation { self.code = code.to_s.strip.upcase }
  validates :code, presence: true, uniqueness: { case_sensitive: false }
  validates :amount, numericality: { only_integer: true, greater_than: 0 }
  validates :amount, numericality: { less_than_or_equal_to: 100 }, if: :percent?

  # Codes are switched off (active: false), never deleted —
  # old orders still point at the code they were paid with.

  # nil when the code can be used, otherwise the reason the shopper sees
  def rejection_reason(at: Time.current)
    return :inactive unless active?
    return :expired if expires_at && expires_at <= at
    nil
  end

  # integer cents, never more than the subtotal
  def discount_for(subtotal_cents)
    raw = percent? ? (subtotal_cents * amount / 100.0).round : amount
    [raw, subtotal_cents].min
  end
end`,
          },
          {
            name: 'app/controllers/api/cart/promo_codes_controller.rb',
            code: `class Api::Cart::PromoCodesController < Api::BaseController
  before_action :authenticate!

  # POST /api/cart/promo_code  { "code": "WELCOME10" }
  def create
    promo = PromoCode.find_by(code: params.require(:code).strip.upcase)
    return render_error(:not_found, t("promo.unknown")) unless promo

    if (reason = promo.rejection_reason)
      return render_error(:unprocessable_entity, t("promo.#{reason}"))
    end

    # One code per cart: applying a new one replaces the old one.
    # The code lives on the server-side cart, so the server prices it.
    current_cart.update!(promo_code: promo)
    render json: CartSerializer.new(current_cart)
  end

  # DELETE /api/cart/promo_code
  def destroy
    current_cart.update!(promo_code: nil)
    render json: CartSerializer.new(current_cart)
  end
end`,
          },
          {
            name: 'app/services/checkout.rb',
            code: `class Checkout
  class PromoRejected < StandardError; end

  def initialize(cart)
    @cart = cart
  end

  def call!
    Order.transaction do
      @cart.lock!   # SELECT … FOR UPDATE — a double-tapped checkout waits here

      promo = @cart.promo_code
      # The code may have been switched off or expired since it was applied
      if promo && (reason = promo.rejection_reason)
        raise PromoRejected, reason  # rolls back: no order, nothing charged
      end

      subtotal = @cart.subtotal_cents          # from the DB, never the client
      discount = promo ? promo.discount_for(subtotal) : 0

      order = @cart.user.orders.create!(
        subtotal_cents: subtotal,
        discount_cents: discount,
        total_cents: subtotal - discount,
        promo_code: promo&.code                # what was actually paid, frozen
      )
      @cart.clear!
      order
    end
  end
end`,
          },
        ]}
      />
    </DemoPanel>
  );
}
