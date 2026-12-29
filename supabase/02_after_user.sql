-- Run after creating your brother's user (the project must have only that user).
insert into public.categories (user_id, name, type)
select u.id, c, 'expense' from auth.users u
cross join unnest(array['Food & Dining','Groceries','Transport','Shopping','Bills & Utilities',
  'Entertainment','Health','Education','Transfers','Other']) c
on conflict do nothing;

insert into public.payment_accounts (user_id, name, bank_name)
select id, 'HDFC Savings', 'HDFC Bank' from auth.users;

-- Copy this ID into GMAIL_USER_ID
select id as gmail_user_id, email from auth.users;
