-- Create team_members table
CREATE TABLE public.team_members (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  position text NOT NULL,
  qualification text,
  display_order integer NOT NULL DEFAULT 0,
  active boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

-- Create policies for public viewing
CREATE POLICY "Anyone can view active team members"
ON public.team_members
FOR SELECT
USING (active = true);

-- Create policies for authenticated users to manage team members
CREATE POLICY "Authenticated users can insert team members"
ON public.team_members
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users can update team members"
ON public.team_members
FOR UPDATE
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can delete team members"
ON public.team_members
FOR DELETE
TO authenticated
USING (true);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_team_members_updated_at
BEFORE UPDATE ON public.team_members
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert initial team data
INSERT INTO public.team_members (name, position, qualification, display_order) VALUES
('Mr. I.K. Frimpong', 'Managing Director', 'B.Sc. Construction Management', 1),
('Mr. Isaac Appiah', 'Assistant Director', 'B.Sc. Civil Engineering', 2),
('Christian Telfer', 'Quantity Surveyor', 'B.Sc. Quantity Surveying', 3),
('Steven Nkrumah', 'Accountant', 'ACCA Certified', 4),
('Addie Sarpong', 'Civil Engineer', 'B.Eng. Civil Engineering', 5),
('Eric Owusu', 'Site Supervisor', 'HND Construction Technology', 6);