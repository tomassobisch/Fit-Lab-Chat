-- Tareas de desarrollo que los bots encargan al worker de tu Mac (scripts/dev-worker.js)
-- Ejecuta esto en el SQL Editor de Supabase.
--
-- Flujo de estados:
--   pendiente -> (✅ en Telegram) aprobada -> en_progreso -> lista -> (🚀 en Telegram) fusionar -> fusionada
--   cualquier punto -> descartada / error
--
-- Seguridad: la tabla es accesible con la clave pública (como el resto de tablas tj_),
-- pero el worker SOLO ejecuta tareas cuya aprobación está firmada con DEV_WORKER_SECRET,
-- un secreto que solo conocen Vercel (al pulsar el botón de Telegram) y tu Mac.
-- Cambiar el estado o el texto desde fuera invalida la firma y el worker la rechaza.

CREATE TABLE IF NOT EXISTS tj_dev_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    proyecto TEXT NOT NULL CHECK (proyecto IN ('fitlabchat', 'sobtom')),
    titulo TEXT NOT NULL,
    descripcion TEXT NOT NULL,
    agente TEXT,
    estado TEXT NOT NULL DEFAULT 'pendiente'
        CHECK (estado IN ('pendiente', 'aprobada', 'en_progreso', 'lista', 'fusionar', 'fusionada', 'descartar', 'descartada', 'error')),
    firma_aprobacion TEXT,
    firma_fusion TEXT,
    rama TEXT,
    commit_sha TEXT,
    resumen TEXT,
    error TEXT,
    creado_en TIMESTAMPTZ DEFAULT now(),
    actualizado_en TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS tj_dev_tasks_estado_idx ON tj_dev_tasks (estado, creado_en);

ALTER TABLE tj_dev_tasks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Acceso total dev tasks" ON tj_dev_tasks;
CREATE POLICY "Acceso total dev tasks" ON tj_dev_tasks FOR ALL USING (true) WITH CHECK (true);

ALTER PUBLICATION supabase_realtime ADD TABLE tj_dev_tasks;
