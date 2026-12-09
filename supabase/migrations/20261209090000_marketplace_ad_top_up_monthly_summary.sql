-- The image and Admin dashboard show deposits made in the current Vietnam calendar month.
-- Keep cumulative totals and the latest 20 history entries for reconciliation.
create or replace function public.get_marketplace_ad_finance_summary()
returns table(marketplace_code text, ads_top_up bigint, available_balance bigint, balance_captured_at timestamptz)
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if coalesce(auth.role(), '') <> 'service_role'
     and current_user <> 'service_role'
     and not public.is_admin() then
    raise exception 'Forbidden';
  end if;

  return query
  select top_up.marketplace_code, top_up.amount,
    case when top_up.marketplace_code = 'TIKTOK' then tiktok.available_cash_balance
         when top_up.marketplace_code = 'SHOPEE' then shopee.available_cash_balance end,
    case when top_up.marketplace_code = 'TIKTOK' then tiktok.captured_at
         when top_up.marketplace_code = 'SHOPEE' then shopee.captured_at end
  from public.marketplace_ad_top_ups top_up
  left join lateral (
    select available_cash_balance, captured_at from public.tiktok_ad_balance_snapshots
    order by captured_at desc limit 1
  ) tiktok on top_up.marketplace_code = 'TIKTOK'
  left join lateral (
    select available_cash_balance, captured_at from public.shopee_ad_balance_snapshots
    order by captured_at desc limit 1
  ) shopee on top_up.marketplace_code = 'SHOPEE'
  union all
  select top_up.marketplace_code || '_MONTH',
    coalesce(sum(history.deposit_amount), 0)::bigint, null::bigint, null::timestamptz
  from public.marketplace_ad_top_ups top_up
  left join public.marketplace_ad_top_up_history history
    on history.marketplace_code = top_up.marketplace_code
   and history.event_type = 'DEPOSIT'
   and history.created_at >= (date_trunc('month', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh')
   and history.created_at < ((date_trunc('month', now() at time zone 'Asia/Ho_Chi_Minh') + interval '1 month') at time zone 'Asia/Ho_Chi_Minh')
  group by top_up.marketplace_code
  union all
  select history.marketplace_code || '_HISTORY', history.deposit_amount, history.new_amount, history.created_at
  from (
    select h.*, row_number() over (
      partition by h.marketplace_code order by h.created_at desc, h.id desc
    ) as row_num
    from public.marketplace_ad_top_up_history h
  ) history
  where history.row_num <= 20;
end;
$$;

revoke all on function public.get_marketplace_ad_finance_summary() from public, anon;
grant execute on function public.get_marketplace_ad_finance_summary() to authenticated, service_role;

comment on function public.get_marketplace_ad_finance_summary() is
  'Admin/automation finance totals, Vietnam-calendar-month deposit sums, and up to 20 recent history rows per marketplace.';
