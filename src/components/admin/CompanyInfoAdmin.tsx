import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Save, Upload, X, Image as ImageIcon } from 'lucide-react';

interface InfoField {
  key: string;
  label: string;
  type: 'input' | 'textarea' | 'color';
  category: string;
}

interface InfoField {
  key: string;
  label: string;
  type: 'input' | 'textarea' | 'color';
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
  { key: 'office_hours', label: 'Office Hours', type: 'input', category: 'contact' },
  { key: 'social_facebook', label: 'Facebook URL', type: 'input', category: 'social' },
  { key: 'social_instagram', label: 'Instagram URL', type: 'input', category: 'social' },
  { key: 'social_linkedin', label: 'LinkedIn URL', type: 'input', category: 'social' },
  { key: 'social_twitter', label: 'Twitter/X URL', type: 'input', category: 'social' },
  { key: 'about_intro', label: 'About Introduction', type: 'textarea', category: 'about' },
  { key: 'about_description', label: 'About Description', type: 'textarea', category: 'about' },
  { key: 'mission', label: 'Mission Statement', type: 'textarea', category: 'about' },
  { key: 'vision', label: 'Vision Statement', type: 'textarea', category: 'about' },
  { key: 'email_subject', label: 'Confirmation Email Subject', type: 'input', category: 'email' },
  { key: 'email_greeting', label: 'Email Greeting (use {name} for client name)', type: 'input', category: 'email' },
  { key: 'email_body', label: 'Email Body Text', type: 'textarea', category: 'email' },
  { key: 'email_closing', label: 'Email Closing Text', type: 'textarea', category: 'email' },
  { key: 'email_signature', label: 'Email Signature (Team Name)', type: 'input', category: 'email' },
  { key: 'email_header_color', label: 'Header/Title Color', type: 'color', category: 'email' },
  { key: 'email_button_color', label: 'Button/Accent Color', type: 'color', category: 'email' },
];

const CompanyInfoAdmin = () => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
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
      // Save all text fields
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

      // Save logo URL if it exists
      if (values.email_logo) {
        const { error } = await supabase
          .from('company_info')
          .upsert({ 
            key: 'email_logo', 
            value: values.email_logo, 
            category: 'email' 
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

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({ title: 'Error', description: 'Please upload an image file', variant: 'destructive' });
      return;
    }

    setUploadingLogo(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `email-logo-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('project-images')
        .getPublicUrl(fileName);

      setValues({ ...values, email_logo: publicUrl });
      
      // Save immediately to database
      await supabase
        .from('company_info')
        .upsert({ 
          key: 'email_logo', 
          value: publicUrl, 
          category: 'email' 
        }, { onConflict: 'key' });

      toast({ title: 'Success', description: 'Logo uploaded successfully' });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleRemoveLogo = async () => {
    setValues({ ...values, email_logo: '' });
    await supabase
      .from('company_info')
      .upsert({ 
        key: 'email_logo', 
        value: '', 
        category: 'email' 
      }, { onConflict: 'key' });
    toast({ title: 'Success', description: 'Logo removed' });
  };

  if (loading) {
    return <div className="text-center py-8">Loading company information...</div>;
  }

  const categories = [
    { id: 'general', title: 'General Information' },
    { id: 'contact', title: 'Contact Details' },
    { id: 'social', title: 'Social Media Links' },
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
            {/* Logo upload for email category */}
            {category.id === 'email' && (
              <div className="space-y-2">
                <Label>Email Header Logo</Label>
                <div className="flex items-center gap-4">
                  {values.email_logo ? (
                    <div className="relative">
                      <img 
                        src={values.email_logo} 
                        alt="Email logo" 
                        className="h-16 w-auto object-contain border rounded p-2 bg-background"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute -top-2 -right-2 h-6 w-6"
                        onClick={handleRemoveLogo}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <div className="h-16 w-32 border-2 border-dashed rounded flex items-center justify-center text-muted-foreground">
                      <ImageIcon className="h-6 w-6" />
                    </div>
                  )}
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                    <Button
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingLogo}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      {uploadingLogo ? 'Uploading...' : 'Upload Logo'}
                    </Button>
                    <p className="text-xs text-muted-foreground mt-1">
                      Recommended: 200x60px, PNG or JPG
                    </p>
                  </div>
                </div>
              </div>
            )}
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
                  ) : field.type === 'color' ? (
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        id={field.key}
                        value={values[field.key] || '#2c3e50'}
                        onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                        className="h-10 w-16 cursor-pointer rounded border"
                      />
                      <Input
                        value={values[field.key] || '#2c3e50'}
                        onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
                        className="w-32"
                        placeholder="#2c3e50"
                      />
                    </div>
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
