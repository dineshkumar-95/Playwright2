export const COMMON_IGNORE_FIELDS = [
  '***.id',
  '***.created_at',
  '***.updated_at',
  '***.resource_version',
] as const;

export const CUSTOMER_IGNORE_FIELDS = [
  'customer.email',
  'customer.created_from_ip',
  'customer.primary_payment_source_id',
  'customer.mrr',
  'customer.payment_method.reference_id',
  'customer.payment_method.gateway_account_id',
] as const;

export const SUBSCRIPTION_IGNORE_FIELDS = [
  'subscription.customer_id',
  'subscription.current_term_start',
  'subscription.current_term_end',
  'subscription.next_billing_at',
  'subscription.started_at',
  'subscription.activated_at',
  'subscription.due_since',
  'subscription.subscription_items[*].current_term_start',
  'subscription.subscription_items[*].current_term_end',
  'subscription.subscription_items[*].next_billing_at',
] as const;

export const CARD_IGNORE_FIELDS = [
  'card.customer_id',
  'card.payment_source_id',
  'card.ip_address',
  'card.gateway_account_id',
] as const;

export const INVOICE_IGNORE_FIELDS = [
  'invoice.customer_id',
  'invoice.subscription_id',
  'invoice.date',
  'invoice.due_date',
  'invoice.generated_at',
  'invoice.line_items[*].subscription_id',
  'invoice.line_items[*].customer_id',
  'invoice.line_items[*].date_from',
  'invoice.line_items[*].date_to',
  'invoice.line_item_tiers[*].line_item_id',
] as const;

export function combineIgnoreFields(...lists: readonly (readonly string[])[]): string[] {
  return [...new Set(lists.flat())];
}

export const CREATE_CUSTOMER_IGNORE_FIELDS = combineIgnoreFields(
  COMMON_IGNORE_FIELDS,
  CUSTOMER_IGNORE_FIELDS,
  CARD_IGNORE_FIELDS,
);

export const CREATE_SUBSCRIPTION_IGNORE_FIELDS = combineIgnoreFields(
  COMMON_IGNORE_FIELDS,
  CUSTOMER_IGNORE_FIELDS,
  SUBSCRIPTION_IGNORE_FIELDS,
  CARD_IGNORE_FIELDS,
  INVOICE_IGNORE_FIELDS,
);
