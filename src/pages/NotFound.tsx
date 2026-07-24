import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <section className="min-h-screen flex items-center justify-center bg-background px-6">
    <div className="text-center max-w-md">
      <p className="text-7xl font-display font-black text-primary mb-4">404</p>
      <h1 className="text-3xl mb-3">Page Not Found</h1>
      <p className="text-muted-foreground mb-8">The page you're looking for doesn't exist.</p>
      <Button asChild><Link to="/">Return Home</Link></Button>
    </div>
  </section>
);

export default NotFound;
