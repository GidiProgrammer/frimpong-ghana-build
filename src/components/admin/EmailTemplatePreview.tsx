import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail } from 'lucide-react';
import { useCompanyInfo } from '@/hooks/useCompanyInfo';

const EmailTemplatePreview = () => {
  const { getValue } = useCompanyInfo();
  
  const companyName = getValue('company_name', 'IKF Construction');
  const address = getValue('address', 'P.O. Box 7108, Accra – North, Ghana');
  const phonePrimary = getValue('phone_primary', '0244539635');
  const phoneSecondary = getValue('phone_secondary', '0208890901');
  const email = getValue('email', 'ikfrimpong123@yahoo.com');
  
  // Email template customization
  const emailSubject = getValue('email_subject', `Thank you for contacting ${companyName}`);
  const emailGreeting = getValue('email_greeting', 'Thank you for your message, {name}!');
  const emailBody = getValue('email_body', 'We have received your message and will get back to you as soon as possible.');
  const emailClosing = getValue('email_closing', 'Best regards,');
  const emailSignature = getValue('email_signature', `${companyName} Team`);
  const emailLogo = getValue('email_logo', '');
  const headerColor = getValue('email_header_color', '#2c3e50');
  const buttonColor = getValue('email_button_color', '#3498db');

  // Replace placeholder for preview
  const displayGreeting = emailGreeting.replace('{name}', '[Client Name]');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mail className="h-5 w-5" />
          Client Confirmation Email Preview
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          This is what clients receive after submitting the contact form. Customize it in the Email Template section above.
        </p>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-hidden bg-background">
          {/* Email Header */}
          <div className="bg-muted px-4 py-2 border-b flex items-center gap-2 text-sm">
            <span className="font-medium">From:</span>
            <span className="text-muted-foreground">{companyName} &lt;onboarding@resend.dev&gt;</span>
          </div>
          <div className="bg-muted px-4 py-2 border-b flex items-center gap-2 text-sm">
            <span className="font-medium">To:</span>
            <span className="text-muted-foreground">[Client Email]</span>
          </div>
          <div className="bg-muted px-4 py-2 border-b flex items-center gap-2 text-sm">
            <span className="font-medium">Subject:</span>
            <span className="text-muted-foreground">{emailSubject}</span>
          </div>
          
          {/* Email Body Preview */}
          <div className="p-6" style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto' }}>
            {emailLogo && (
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <img src={emailLogo} alt={companyName} style={{ maxHeight: '60px', width: 'auto' }} />
              </div>
            )}
            <h2 style={{ color: headerColor, marginBottom: '16px' }}>
              {displayGreeting}
            </h2>
            <p style={{ color: '#333', marginBottom: '16px' }}>
              {emailBody}
            </p>
            
            <div style={{ 
              backgroundColor: '#f8f9fa', 
              padding: '20px', 
              borderRadius: '8px', 
              margin: '20px 0',
              borderLeft: `4px solid ${buttonColor}`
            }}>
              <p style={{ fontWeight: 'bold', marginBottom: '8px', color: headerColor }}>Your message:</p>
              <p style={{ whiteSpace: 'pre-wrap', color: '#666', fontStyle: 'italic' }}>
                [Client message will appear here]
              </p>
            </div>
            
            <p style={{ marginBottom: '24px' }}>
              {emailClosing}<br />
              <strong style={{ color: headerColor }}>{emailSignature}</strong>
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
