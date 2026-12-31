import React from 'react';
import Layout from '../components/Layout';

export default function Disclaimer() {
  return (
    <Layout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-8 tracking-tight">Disclaimer</h1>
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200 prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-black prose-p:text-slate-600 prose-a:text-emerald-600">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
            
            <h3>1. General Disclaimer</h3>
            <p>The information provided by Smartly Digital Solutions ("we," "us," or "our") on our website is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.</p>

            <h3>2. Earnings Disclaimer</h3>
            <p>Any earnings or income statements, or any earnings or income examples, are only estimates of what we think you could earn. There is no assurance you will do as well as stated in any examples. If you rely upon any figures provided, you must accept the entire risk of not doing as well as the information provided.</p>
            <p>Where specific income or earnings figures are used and attributed to an individual or business, those persons or businesses have earned that amount. There is no assurance that you will do as well. If you rely upon our figures, you must accept the entire risk of not doing as well.</p>

            <h3>3. Testimonials Disclaimer</h3>
            <p>The Site may contain testimonials by users of our products and/or services. These testimonials reflect the real-life experiences and opinions of such users. However, the experiences are personal to those particular users, and may not necessarily be representative of all users of our products and/or services. We do not claim, and you should not assume, that all users will have the same experiences. YOUR INDIVIDUAL RESULTS MAY VARY.</p>

            <h3>4. Professional Disclaimer</h3>
            <p>The Site cannot and does not contain legal, medical, tax, or other professional advice. The information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. We do not provide any kind of legal, medical, tax, or other professional advice. THE USE OR RELIANCE OF ANY INFORMATION CONTAINED ON THE SITE IS SOLELY AT YOUR OWN RISK.</p>

            <h3>5. External Links Disclaimer</h3>
            <p>The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.</p>

            <h3>6. Contact Us</h3>
            <p>If you have any questions about this Disclaimer, please contact us at support@smartlydigitalsolutions.com.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
