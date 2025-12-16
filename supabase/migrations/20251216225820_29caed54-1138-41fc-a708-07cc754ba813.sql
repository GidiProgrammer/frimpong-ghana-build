-- Create company_info table for dynamic site content
CREATE TABLE public.company_info (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT NOT NULL UNIQUE,
    value TEXT,
    category TEXT NOT NULL DEFAULT 'general',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.company_info ENABLE ROW LEVEL SECURITY;

-- Anyone can view company info (public data)
CREATE POLICY "Anyone can view company info"
ON public.company_info
FOR SELECT
USING (true);

-- Only admins can modify
CREATE POLICY "Admins can insert company info"
ON public.company_info
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update company info"
ON public.company_info
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete company info"
ON public.company_info
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Add trigger for updated_at
CREATE TRIGGER update_company_info_updated_at
BEFORE UPDATE ON public.company_info
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default values
INSERT INTO public.company_info (key, value, category) VALUES
('company_name', 'I.K. Frimpong Construction Company Limited', 'general'),
('tagline', 'Building with Integrity and Excellence', 'general'),
('established_year', '2005', 'general'),
('phone_primary', '0244539635', 'contact'),
('phone_secondary', '0208890901', 'contact'),
('email', 'ikfrimpong123@yahoo.com', 'contact'),
('address', 'P.O. Box 7108, Accra – North', 'contact'),
('about_intro', 'I.K. Frimpong Construction Company Limited was established in 2005 and has since grown to become one of the most trusted names in the Ghanaian construction industry.', 'about'),
('about_description', 'With a commitment to excellence and integrity, we have successfully delivered numerous residential, commercial, and infrastructure projects across Ghana. Our team of experienced professionals ensures that every project meets the highest standards of quality and safety.', 'about'),
('mission', 'To deliver exceptional construction services that exceed client expectations while maintaining the highest standards of integrity, quality, and safety.', 'about'),
('vision', 'To be the leading construction company in Ghana, recognized for innovation, reliability, and sustainable building practices.', 'about');