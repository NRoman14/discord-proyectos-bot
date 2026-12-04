begin;

create table public.proyectos (
  id uuid primary key default gen_random_uuid(),
  servidor_id text not null,
  interaccion_id text not null unique,
  nombre text not null check (length(btrim(nombre)) > 0),
  plantilla text not null check (plantilla in ('basica', 'hackaton')),
  estado text not null default 'creando'
    check (estado in ('creando', 'activo', 'error', 'archivado')),
  rol_id text,
  categoria_id text,
  creado_por text not null,
  creado_en timestamptz not null default now()
);

alter table public.proyectos enable row level security;

revoke all on table public.proyectos from anon, authenticated;
grant select, insert, update, delete on table public.proyectos to service_role;

commit;
