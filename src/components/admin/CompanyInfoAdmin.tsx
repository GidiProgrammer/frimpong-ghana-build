import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Save } from 'lucide-react';

interface InfoField {
  key: string;
  label: string;
  type: 'input' | 'textarea';
  category: string;
}

const fields: InfoField[] = [
  { key: 'company_name', label: 'Company Name', type: 'input', category: 'general' },
  { key: 'tagline', label: 'Tagline', type: 'input', category: 'general' },
  { key: 'established_year', label: 'Established Year', type: 'input', category: 'general' },
  { key: 'phone_primary', label: 'Primary Phone', type: 'input', category: 'contact' },
  { key: 'phone_secondary', label: 'Secondary Phone', type: 'input', category: 'contact' },
  { key: 'email', label: 'Email Address', type: 'input', category: 'contact' },
  { key: 'address', label: 'Address', type: 'input', category: 'contact' },
  { key: 'about_intro', label: 'About Introduction', type: 'textarea', category: 'about' },
  { key: 'about_description', label: 'About Description', type: 'textarea', category: 'about' },
  { key: 'mission', label: 'Mission Statement', type: 'textarea', category: 'about' },
  { key: 'vision', label: 'Vision Statement', type: 'textarea', category: 'about' },
  { key: 'email_subject', label: 'Confirmation Email Subject', type: 'input', category: 'email' },
  { key: 'email_greeting', label: 'Email Greeting (use {name} for client name)', type: 'input', category: 'email' },
  { key: 'email_body', label: 'Email Body Text', type: 'textarea', category: 'email' },
  { key: 'email_closing', label: 'Email Closing Text', type: 'textarea', category: 'email' },
  { key: 'email_signature', label: 'Email Signature (Team Name)', type: 'input', category: 'email' },
];

const CompanyInfoAdmin = () => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchInfo();
  }, []);

  const fetchInfo = async () => {
    const { data, error } = await supabase
      .from('company_info')
      .select('key, value');

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else if (data) {
      const valueMap: Record<string, string> = {};
      data.forEach(item => {
        valueMap[item.key] = item.value || '';
      });
      setValues(valueMap);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    
    try {
      for (const field of fields) {
        const { error } = await supabase
          .from('company_info')
          .upsert({ 
            key: field.key, 
            value: values[field.key] || '', 
            category: field.category 
          }, { onConflict: 'key' });

        if (error) throw error;
      }
      
      toast({ title: 'Success', description: 'Company information updated successfully' });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading company information...</div>;
  }

  const categories = [
    { id: 'general', title: 'General Information' },
    { id: 'contact', title: 'Contact Details' },
    { id: 'about', title: 'About Section' },
    { id: 'email', title: 'Email Template' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Company Information</h2>
        <Button onClick={handleSave} disabled={saving}>
          <Save className="mr-2 h-4 w-4" />
          {saving ? 'Saving...' : 'Save All Changes'}
        </Button>
      </div>

      {categories.map(category => (
        <Card key={category.id}>
          <CardHeader>
            <CardTitle className="text-lg">{category.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {fields
              .filter(f => f.category === category.id)
              .map(field => (
                <div key={field.key} className="space-y-2">
                  <Label htmlFor={field.key}>{field.label}</Label>
                  {field.type === 'textarea' ? (
                    <Textarea
                      id={field.key}
                      value={values[field.key] || ''}
                      onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                      rows={3}
                    />
                  ) : (
                    <Input
                      id={field.key}
                      value={values[field.key] || ''}
                      onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                    />
                  )}
                </div>
              ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default CompanyInfoAdmin;
