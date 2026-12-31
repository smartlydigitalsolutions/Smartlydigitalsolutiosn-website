import React from 'react';
import Layout from '../components/Layout';

export default function TermsOfUse() {
  return (
    <Layout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-8 tracking-tight">Terms of Use</h1>
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200 prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-black prose-p:text-slate-600 prose-a:text-emerald-600">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            
            <h3>1. Acceptance of Terms</h3>
            <p>By accessing and using the Smartly Digital Solutions website and services ("Service"), you accept and agree to be bound by the terms and provision of this agreement.</p>

            <h3>2. Service Description</h3>
            <p>Smartly Digital Solutions provides AI-powered marketing and growth infrastructure for local businesses, including but not limited to Sales OS, Local Growth AI, and Smart Traffic solutions.</p>

            <h3>3. User Conduct</h3>
            <p>You agree to use the Service only for lawful purposes. You are prohibited from posting or transmitting to or from this Service any unlawful, threatening, libelous, defamatory, obscene, pornographic, or other material that would violate any law.</p>

            <h3>4. Intellectual Property</h3>
            <p>All content included on this site, such as text, graphics, logos, button icons, images, audio clips, digital downloads, data compilations, and software, is the property of Smartly Digital Solutions or its content suppliers and protected by international copyright laws.</p>

            <h3>5. Limitation of Liability</h3>
            <p>In no event shall Smartly Digital Solutions be liable for any direct, indirect, incidental, special, exemplary, or consequential damages (including, but not limited to, procurement of substitute goods or services; loss of use, data, or profits; or business interruption) however caused and on any theory of liability, whether in contract, strict liability, or tort (including negligence or otherwise) arising in any way out of the use of this service, even if advised of the possibility of such damage.</p>

            <h3>6. Modifications to Terms</h3>
            <p>Smartly Digital Solutions reserves the right to change these conditions from time to time as it sees fit and your continued use of the site will signify your acceptance of any adjustment to these terms.</p>

            <h3>7. Contact Us</h3>
            <p>If you have any questions about these Terms, please contact us at support@smartlydigitalsolutions.com.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
