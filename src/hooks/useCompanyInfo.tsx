import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface CompanyInfo {
  [key: string]: string;
}

export function useCompanyInfo() {
  const [info, setInfo] = useState<CompanyInfo>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanyInfo();
  }, []);

  const fetchCompanyInfo = async () => {
    const { data, error } = await supabase
      .from('company_info')
      .select('key, value');

    if (!error && data) {
      const infoMap: CompanyInfo = {};
      data.forEach(item => {
        infoMap[item.key] = item.value || '';
      });
      setInfo(infoMap);
    }
    setLoading(false);
  };

  const getValue = (key: string, fallback: string = '') => {
    return info[key] || fallback;
  };

  return { info, loading, getValue, refetch: fetchCompanyInfo };
}
