import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center space-y-4">
        <span className="font-mono text-xs text-[#3B82F6]">404</span>
        <h1 className="text-xl font-bold">Page not found</h1>
        <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
          The route you requested does not exist in this AlgoVerse workspace.
        </p>
        <Link to="/">
          <Button variant="primary" size="sm">Return Home</Button>
        </Link>
      </Card>
    </div>
  );
}
