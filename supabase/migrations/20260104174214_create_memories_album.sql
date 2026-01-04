/*
  # Álbum de Memórias - Schema

  1. Nova Tabela
    - `memories`
      - `id` (uuid, primary key) - Identificador único
      - `title` (text) - Título da memória
      - `description` (text) - Texto/história da memória
      - `image_url` (text) - URL da foto
      - `date` (date) - Data da memória
      - `order_position` (integer) - Ordem de exibição
      - `created_at` (timestamptz) - Data de criação
      - `updated_at` (timestamptz) - Data de atualização
  
  2. Storage
    - Bucket `memory-photos` para armazenar as fotos
  
  3. Segurança
    - RLS habilitado na tabela `memories`
    - Políticas públicas de leitura (para a namorada ver)
    - Políticas restritas de escrita (apenas autenticado pode adicionar/editar)
*/

-- Criar tabela de memórias
CREATE TABLE IF NOT EXISTS memories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text,
  date date DEFAULT CURRENT_DATE,
  order_position integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;

-- Políticas: Qualquer pessoa pode ver as memórias (público)
CREATE POLICY "Anyone can view memories"
  ON memories FOR SELECT
  USING (true);

-- Apenas usuários autenticados podem inserir memórias
CREATE POLICY "Authenticated users can insert memories"
  ON memories FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Apenas usuários autenticados podem atualizar memórias
CREATE POLICY "Authenticated users can update memories"
  ON memories FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Apenas usuários autenticados podem deletar memórias
CREATE POLICY "Authenticated users can delete memories"
  ON memories FOR DELETE
  TO authenticated
  USING (true);

-- Criar bucket de storage para fotos
INSERT INTO storage.buckets (id, name, public)
VALUES ('memory-photos', 'memory-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Políticas de storage: público pode ver, apenas autenticado pode fazer upload
CREATE POLICY "Public can view memory photos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'memory-photos');

CREATE POLICY "Authenticated users can upload memory photos"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'memory-photos');

CREATE POLICY "Authenticated users can update memory photos"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'memory-photos')
  WITH CHECK (bucket_id = 'memory-photos');

CREATE POLICY "Authenticated users can delete memory photos"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'memory-photos');