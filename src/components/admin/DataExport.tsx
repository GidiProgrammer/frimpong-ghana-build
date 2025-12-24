import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const DataExport = () => {
  const [exporting, setExporting] = useState(false);
  const { toast } = useToast();

  const handleExport = async () => {
    setExporting(true);
    try {
      // Fetch all data in parallel
      const [companyInfoRes, projectsRes, teamRes, projectImagesRes] = await Promise.all([
        supabase.from('company_info').select('*'),
        supabase.from('projects').select('*'),
        supabase.from('team_members').select('*'),
        supabase.from('project_images').select('*'),
      ]);

      const exportData = {
        exportedAt: new Date().toISOString(),
        companyInfo: companyInfoRes.data || [],
        projects: projectsRes.data || [],
        teamMembers: teamRes.data || [],
        projectImages: projectImagesRes.data || [],
      };

      // Create and download JSON file
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: 'Export successful',
        description: 'Your data has been exported successfully.',
      });
    } catch (error) {
      toast({
        title: 'Export failed',
        description: 'Failed to export data. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setExporting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Backup & Export</CardTitle>
        <CardDescription>
          Download all your company settings, projects, and team data as a JSON file.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleExport} disabled={exporting}>
          {exporting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Download className="mr-2 h-4 w-4" />
          )}
          {exporting ? 'Exporting...' : 'Export All Data'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default DataExport;
