-- Create voting_sessions table
CREATE TABLE public.voting_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL DEFAULT 'Tech Conference Voting',
  is_active BOOLEAN NOT NULL DEFAULT false,
  voting_time_left INTEGER NOT NULL DEFAULT 300,
  development_time_left INTEGER NOT NULL DEFAULT 2700,
  is_development_mode BOOLEAN NOT NULL DEFAULT false,
  is_demo_mode BOOLEAN NOT NULL DEFAULT false,
  winner_project_id UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create projects table
CREATE TABLE public.projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID REFERENCES public.voting_sessions(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  votes_count INTEGER NOT NULL DEFAULT 0,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create votes table
CREATE TABLE public.votes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID REFERENCES public.voting_sessions(id) ON DELETE CASCADE,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  voter_ip TEXT,
  voter_fingerprint TEXT,
  is_demo_vote BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.voting_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (public read access for voting app)
CREATE POLICY "Anyone can view voting sessions"
  ON public.voting_sessions FOR SELECT USING (true);

CREATE POLICY "Anyone can view projects"
  ON public.projects FOR SELECT USING (true);

CREATE POLICY "Anyone can view votes"
  ON public.votes FOR SELECT USING (true);

CREATE POLICY "Anyone can insert votes"
  ON public.votes FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update voting sessions"
  ON public.voting_sessions FOR UPDATE USING (true);

CREATE POLICY "Anyone can update projects"
  ON public.projects FOR UPDATE USING (true);

-- Create triggers for updated_at
CREATE TRIGGER update_voting_sessions_updated_at
  BEFORE UPDATE ON public.voting_sessions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert initial voting session and projects
INSERT INTO public.voting_sessions (id, title) VALUES ('550e8400-e29b-41d4-a716-446655440000', 'Tech Conference Voting');

INSERT INTO public.projects (session_id, title, description, display_order) VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 'Personal Finance App', 'Track income and expenses with smart budgeting tools and financial insights.', 1),
  ('550e8400-e29b-41d4-a716-446655440000', 'Notion-style Workspace', 'Manage tasks, notes, and projects in a unified productivity workspace.', 2),
  ('550e8400-e29b-41d4-a716-446655440000', 'Fast E-commerce Store Builder', 'Create beautiful online shops quickly with drag-and-drop simplicity.', 3);

-- Enable realtime
ALTER TABLE public.voting_sessions REPLICA IDENTITY FULL;
ALTER TABLE public.projects REPLICA IDENTITY FULL;
ALTER TABLE public.votes REPLICA IDENTITY FULL;

-- Add tables to realtime publication
ALTER PUBLICATION supabase_realtime ADD TABLE public.voting_sessions;
ALTER PUBLICATION supabase_realtime ADD TABLE public.projects;
ALTER PUBLICATION supabase_realtime ADD TABLE public.votes;