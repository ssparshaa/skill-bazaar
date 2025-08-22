import { useParams, Link } from 'react-router-dom';
import { 
  Star, 
  MapPin, 
  Clock, 
  Award, 
  User, 
  MessageCircle, 
  Heart,
  Share2,
  ArrowLeft,
  Calendar,
  Globe,
  GraduationCap,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useEffect, useState } from 'react';
import { fetchReviews } from '@/data/mockData';
import { toast } from '@/hooks/use-toast';

const ServiceDetail = () => {
  const { id } = useParams();
  const [isFavorited, setIsFavorited] = useState(false);
  
  const [service, setService] = useState<any>(null);
  const [serviceReviews, setServiceReviews] = useState<any[]>([]);
  useEffect(() => {
    // Fetch single service by id
    fetch(`${import.meta.env.VITE_API_URL}/services/${id}`)
      .then(res => res.ok ? res.json() : null)
      .then(data => setService(data));

    // Fetch reviews for this service
    fetchReviews().then(reviews => {
      const filtered = reviews.filter(r => {
        if (typeof r.service === 'string') {
          return r.service === id;
        } else if (r.service && r.service._id) {
          return r.service._id === id;
        }
        return false;
      });
      setServiceReviews(filtered);
    });
  }, [id]);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
          <Link to="/browse">
            <Button>Browse Services</Button>
          </Link>
        </div>
      </div>
    );
  }

  const professional = service.owner;

  const handleOrder = () => {
    toast({
      title: "Order Placed!",
      description: "Your order has been submitted. The professional will contact you soon.",
    });
  };

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    toast({
      title: isFavorited ? "Removed from favorites" : "Added to favorites",
      description: isFavorited ? "Service removed from your favorites" : "Service added to your favorites",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Back Navigation */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-4">
          <Link to="/browse" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Browse
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Service Header */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2">{service.title}</h1>
                  <div className="flex items-center space-x-4 text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{service.averageRating}</span>
                      <span>({service.reviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{service.completedOrders} orders completed</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleFavorite}
                    className={isFavorited ? "text-red-500 border-red-200" : ""}
                  >
                    <Heart className={`h-4 w-4 mr-1 ${isFavorited ? "fill-current" : ""}`} />
                    {isFavorited ? "Favorited" : "Favorite"}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                </div>
              </div>

              {/* Service Images */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {service.images.map((image, index) => (
                  <div key={index} className="aspect-video rounded-lg overflow-hidden">
                    <img
                      src={image}
                      alt={`${service.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="professional">Professional</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({serviceReviews.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>About This Service</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>What You Get</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        Professional {service.category.toLowerCase()} service
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {service.deliveryTimeDays} days delivery
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        Unlimited revisions
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        24/7 communication
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="professional" className="space-y-6">
                {/* Professional Profile */}
                <Card>
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <img
                        src={professional.avatarUrl}
                        alt={professional.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <CardTitle className="text-xl">{professional.name}</CardTitle>
                        <div className="flex items-center space-x-4 text-muted-foreground mt-1">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{professional.location}</span>
                          </div>
                          {professional.age && (
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>{professional.age} years old</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center space-x-1 mt-2">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{professional.averageRating}</span>
                          <span className="text-muted-foreground">({professional.reviewCount} reviews)</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-2">About</h4>
                      <p className="text-muted-foreground">{professional.bio}</p>
                    </div>

                    {professional.education && (
                      <div>
                        <h4 className="font-semibold mb-2 flex items-center">
                          <GraduationCap className="h-4 w-4 mr-1" />
                          Education
                        </h4>
                        <p className="text-muted-foreground">{professional.education}</p>
                      </div>
                    )}

                    <div>
                      <h4 className="font-semibold mb-2">Experience</h4>
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{professional.yearsExperience} years of professional experience</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {professional.skills.map((skill) => (
                          <Badge key={skill} variant="outline">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {professional.certificates && professional.certificates.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <Award className="h-4 w-4 mr-1" />
                          Certifications
                        </h4>
                        <div className="space-y-2">
                          {professional.certificates.map((cert, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span className="text-muted-foreground">{cert}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {professional.languages && professional.languages.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <Globe className="h-4 w-4 mr-1" />
                          Languages
                        </h4>
                        <div className="space-y-1">
                          {professional.languages.map((language, index) => (
                            <span key={index} className="text-muted-foreground block">
                              {language}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                {serviceReviews.length > 0 ? (
                  serviceReviews.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-4">
                          <img
                            src={review.author.avatarUrl}
                            alt={review.author.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{review.author.name}</h4>
                              <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < review.rating
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-muted-foreground'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-muted-foreground">{review.comment}</p>
                            <p className="text-sm text-muted-foreground mt-2">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <p className="text-muted-foreground">No reviews yet. Be the first to review this service!</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Card */}
            <Card className="sticky top-4">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Starting at</p>
                    <p className="text-3xl font-bold text-primary">${service.price}</p>
                  </div>
                  <Badge className="bg-primary/10 text-primary">
                    {service.level}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{service.deliveryTimeDays} days delivery</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-400" />
                    <span>{service.averageRating} rating</span>
                  </div>
                </div>
                
                <Button onClick={handleOrder} className="w-full btn-primary h-12 text-lg">
                  Order Now - ${service.price}
                </Button>
                
                <Button variant="outline" className="w-full h-12">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Contact Professional
                </Button>
                
                <div className="text-center text-sm text-muted-foreground">
                  <p>Safe and secure payment</p>
                  <p>Money-back guarantee</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Professional Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Response time</span>
                  <span className="font-medium">Within 1 hour</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Orders completed</span>
                  <span className="font-medium">{service.completedOrders}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Member since</span>
                  <span className="font-medium">
                    {new Date(professional.createdAt).getFullYear()}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;