import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="text-slate-600 mb-8">The page you are looking for does not exist.</p>
        <Link to="/" className="bg-emerald-600 text-white px-6 py-3 rounded-full font-bold hover:bg-emerald-700 transition-colors">
          Back to Home
        </Link>
      </div>
    </Layout>
  );
}
