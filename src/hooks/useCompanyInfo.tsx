import { useState, useEffect, useCallback } from 'react';
import { sanityClient } from '@/lib/sanity';

interface CompanyInfo {
  [key: string]: string;
}

// Map legacy snake_case keys (used throughout the UI) -> Sanity field names
const KEY_MAP: Record<string, string> = {
  company_name: 'companyName',
  tagline: 'tagline',
  established_year: 'establishedYear',
  about_intro: 'aboutShort',
  about_description: 'aboutLong',
  mission: 'mission',
  vision: 'vision',
  email: 'email',
  phone_primary: 'phone',
  phone_secondary: 'phoneSecondary',
  whatsapp: 'whatsapp',
  address: 'address',
  years_experience: 'yearsExperience',
  projects_completed: 'projectsCompleted',
  clients_served: 'clientsServed',
  social_facebook: 'socialFacebook',
  social_instagram: 'socialInstagram',
  social_linkedin: 'socialLinkedin',
  social_twitter: 'socialTwitter',
};

export function useCompanyInfo() {
  const [info, setInfo] = useState<CompanyInfo>({});
  const [loading, setLoading] = useState(true);

  const fetchCompanyInfo = useCallback(async () => {
    try {
      const doc = await sanityClient.fetch<Record<string, string> | null>(
        `*[_type == "companyInfo"][0]`
      );
      const infoMap: CompanyInfo = {};
      if (doc) {
        for (const [legacy, sanityKey] of Object.entries(KEY_MAP)) {
          const v = doc[sanityKey];
          if (typeof v === 'string') infoMap[legacy] = v;
        }
      }
      setInfo(infoMap);
    } catch (e) {
      console.error('Failed to load company info from Sanity', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCompanyInfo();
  }, [fetchCompanyInfo]);

  const getValue = (key: string, fallback: string = '') => info[key] || fallback;

  return { info, loading, getValue, refetch: fetchCompanyInfo };
}
