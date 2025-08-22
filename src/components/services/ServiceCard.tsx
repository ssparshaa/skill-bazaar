import { Link } from 'react-router-dom';
import { Star, Clock, User } from 'lucide-react';
import { Service } from '@/types';
import { Badge } from '@/components/ui/badge';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
  <Link to={`/services/${service._id}`}>
      <div className="service-card group overflow-hidden">
        {/* Image */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={service.images[0] || '/placeholder.svg'}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="bg-white/90 text-foreground">
              {service.level}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Seller Info */}
          <div className="flex items-center space-x-2 mb-3">
            {typeof service.owner === 'object' && service.owner !== null ? (
              <>
                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <img
                    src={service.owner.avatarUrl || '/placeholder.svg'}
                    alt={service.owner.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium">{service.owner.name}</p>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-muted-foreground">
                      {service.owner.averageRating?.toFixed(1) || 'New'}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ({service.owner.reviewCount})
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <img
                    src={'/placeholder.svg'}
                    alt={"Professional"}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium">Professional</p>
                </div>
              </>
            )}
          </div>

          {/* Title */}
          <h3 className="font-semibold text-base mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {service.title}
          </h3>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {service.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Rating & Stats */}
          <div className="flex items-center justify-between mb-3 text-sm text-muted-foreground">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{service.averageRating.toFixed(1)}</span>
                <span>({service.reviewCount})</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{service.deliveryTimeDays} days</span>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <User className="h-4 w-4" />
              <span>{service.completedOrders}</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm text-muted-foreground">Starting at</span>
              <p className="font-bold text-lg text-primary">
                ${service.price}
              </p>
            </div>
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
              {service.category}
            </Badge>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;