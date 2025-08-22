import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ServiceCard from '@/components/services/ServiceCard';
import { useEffect, useState } from 'react';
import { fetchServices } from '@/data/mockData';

const FeaturedServices = () => {
  const [featuredServices, setFeaturedServices] = useState([]);
  useEffect(() => {
    fetchServices().then(data => setFeaturedServices(data.slice(0, 6)));
  }, []);

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Featured Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Top-rated services from our most talented professionals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredServices.map((service) => (
            <div key={service.id} className="animate-fade-in">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/browse">
            <Button className="btn-primary text-lg px-8 py-4 h-auto group">
              Browse All Services
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;