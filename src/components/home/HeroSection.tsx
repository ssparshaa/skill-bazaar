import { useState } from 'react';
import { Search, ArrowRight, Users, Star, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import heroImage from '@/assets/hero-image.jpg';

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/browse?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const stats = [
    { icon: Users, label: 'Active Professionals', value: '50,000+' },
    { icon: Star, label: 'Avg. Rating', value: '4.8/5' },
    { icon: CheckCircle, label: 'Projects Completed', value: '1M+' }
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Professional marketplace"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
      </div>

      <div className="relative container mx-auto px-4 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
            Find the perfect{' '}
            <span className="gradient-text">freelance services</span>{' '}
            for your business
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in">
            Connect with talented professionals who can help you grow. From web development 
            to design, writing to marketing - find experts ready to deliver exceptional results.
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="mb-12 animate-fade-in">
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  type="search"
                  placeholder="What service are you looking for today?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 h-14 text-lg border-2 focus:border-primary"
                />
              </div>
              <Button 
                type="submit" 
                className="btn-hero h-14 px-8 text-lg font-semibold"
              >
                <Search className="mr-2 h-5 w-5" />
                Search
              </Button>
            </div>
          </form>

          {/* Popular Searches */}
          <div className="mb-12 animate-fade-in">
            <p className="text-sm text-muted-foreground mb-3">Popular searches:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['Website Development', 'Logo Design', 'Content Writing', 'SEO Marketing', 'Mobile App'].map((term) => (
                <Button
                  key={term}
                  variant="outline"
                  size="sm"
                  className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                  onClick={() => {
                    setSearchQuery(term);
                    window.location.href = `/browse?q=${encodeURIComponent(term)}`;
                  }}
                >
                  {term}
                </Button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto animate-fade-in">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 animate-fade-in">
            <Button
              className="btn-secondary text-lg px-8 py-4 h-auto"
              onClick={() => window.location.href = '/signup'}
            >
              Join as Professional
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;