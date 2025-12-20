import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail } from 'lucide-react';
import { useCompanyInfo } from '@/hooks/useCompanyInfo';

const EmailTemplatePreview = () => {
  const { getValue } = useCompanyInfo();
  
  const address = getValue('address', 'P.O. Box 7108, Accra – North, Ghana');
  const phonePrimary = getValue('phone_primary', '0244539635');
  const phoneSecondary = getValue('phone_secondary', '0208890901');
  const email = getValue('email', 'ikfrimpong123@yahoo.com');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mail className="h-5 w-5" />
          Client Confirmation Email Preview
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          This is what clients receive after submitting the contact form
        </p>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-hidden bg-background">
          {/* Email Header */}
          <div className="bg-muted px-4 py-2 border-b flex items-center gap-2 text-sm">
            <span className="font-medium">From:</span>
            <span className="text-muted-foreground">IKF Construction &lt;onboarding@resend.dev&gt;</span>
          </div>
          <div className="bg-muted px-4 py-2 border-b flex items-center gap-2 text-sm">
            <span className="font-medium">To:</span>
            <span className="text-muted-foreground">[Client Email]</span>
          </div>
          <div className="bg-muted px-4 py-2 border-b flex items-center gap-2 text-sm">
            <span className="font-medium">Subject:</span>
            <span className="text-muted-foreground">Thank you for contacting IKF Construction</span>
          </div>
          
          {/* Email Body Preview */}
          <div className="p-6" style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ color: '#2c3e50', marginBottom: '16px' }}>
              Thank you for your message, <span className="text-primary">[Client Name]</span>!
            </h2>
            <p style={{ color: '#333', marginBottom: '16px' }}>
              We have received your message and will get back to you as soon as possible.
            </p>
            
            <div style={{ 
              backgroundColor: '#f8f9fa', 
              padding: '20px', 
              borderRadius: '8px', 
              margin: '20px 0' 
            }}>
              <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>Your message:</p>
              <p style={{ whiteSpace: 'pre-wrap', color: '#666', fontStyle: 'italic' }}>
                [Client message will appear here]
              </p>
            </div>
            
            <p style={{ marginBottom: '24px' }}>
              Best regards,<br />
              <strong>IKF Construction Team</strong>
            </p>
            
            <hr style={{ border: 'none', borderTop: '1px solid #e0e0e0', margin: '30px 0' }} />
            
            <p style={{ color: '#7f8c8d', fontSize: '12px' }}>
              {address}<br />
              Phone: {phonePrimary} / {phoneSecondary}<br />
              Email: {email}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmailTemplatePreview;
