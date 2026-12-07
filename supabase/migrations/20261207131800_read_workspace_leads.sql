-- The Edge Function authenticates the workspace before this internal query runs.
begin;

create function public.read_workspace_leads(
  page_size integer,
  page_offset integer,
  target_ids uuid[],
  from_time timestamptz,
  to_time timestamptz,
  target_model text,
  target_branch text,
  target_source text
)
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  with source_leads as (
    select
      feedback.id,
      feedback.name,
      feedback.phone,
      coalesce(substring(feedback.message from E'^(?:Sales enquiry|Test drive): ([^\n\r]+)'), '') as model,
      coalesce(feedback.showroom, '') as branch,
      'feedback'::text as source,
      coalesce(feedback.message, '') as message,
      feedback.created_at
    from public.feedback_requests as feedback
    where feedback.consent

    union all

    select
      lead.id,
      lead.first_name || ' ' || lead.last_name,
      lead.phone,
      lead.car_model,
      coalesce(lead.city, ''),
      'r8-test-drive'::text,
      '',
      lead.created_at
    from public.r8_leads as lead
    where lead.consent
  ), filtered as (
    select *
    from source_leads as lead
    where (target_ids is null or lead.id = any(target_ids))
      and (from_time is null or lead.created_at >= from_time)
      and (to_time is null or lead.created_at < to_time)
      and (target_model is null or lead.model = target_model)
      and (target_branch is null or lead.branch = target_branch)
      and (target_source is null or lead.source = target_source)
  ), page as (
    select *
    from filtered
    order by created_at desc, id desc, source asc
    limit least(greatest(coalesce(page_size, 50), 1), 100)
    offset least(greatest(coalesce(page_offset, 0), 0), 1000000)
  )
  select jsonb_build_object(
    'rows', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', id,
        'name', name,
        'phone', phone,
        'model', model,
        'branch', branch,
        'source', source,
        'message', message,
        'status', 'new',
        'createdAt', created_at
      ) order by created_at desc, id desc, source asc)
      from page
    ), '[]'::jsonb),
    'total', (select count(*) from filtered)
  );
$$;

revoke all on function public.read_workspace_leads(integer, integer, uuid[], timestamptz, timestamptz, text, text, text)
  from public, anon, authenticated;
grant execute on function public.read_workspace_leads(integer, integer, uuid[], timestamptz, timestamptz, text, text, text)
  to service_role;

commit;
