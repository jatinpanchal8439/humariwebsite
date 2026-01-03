import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Search, Package, Truck, CheckCircle, Clock, MapPin, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { AuthModal } from '@/components/AuthModal';
import { toast } from 'sonner';

interface OrderStatus {
  id: string;
  status: 'processing' | 'shipped' | 'out_for_delivery' | 'delivered';
  items: string[];
  total: number;
  orderDate: string;
  estimatedDelivery: string;
  address: string;
}

const mockOrders: Record<string, OrderStatus> = {
  'ORD001': {
    id: 'ORD001',
    status: 'shipped',
    items: ['Valentine Luxury Hamper', 'Red Rose Box'],
    total: 4498,
    orderDate: '2025-02-10',
    estimatedDelivery: '2025-02-13',
    address: 'New Delhi, India'
  },
  'ORD002': {
    id: 'ORD002',
    status: 'out_for_delivery',
    items: ['Ruby Jewelry Set'],
    total: 4999,
    orderDate: '2025-02-08',
    estimatedDelivery: '2025-02-12',
    address: 'Mumbai, India'
  },
  'ORD003': {
    id: 'ORD003',
    status: 'delivered',
    items: ['Heart Chocolate Box', 'Love Teddy Bear'],
    total: 1798,
    orderDate: '2025-02-05',
    estimatedDelivery: '2025-02-09',
    address: 'Bangalore, India'
  }
};

const statusSteps = [
  { key: 'processing', label: 'Order Processing', icon: Package },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: MapPin },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle },
];

export default function OrderTracking() {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<OrderStatus | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (!orderId.trim()) {
      toast.error('Please enter an order ID');
      return;
    }

    const found = mockOrders[orderId.toUpperCase()];
    setOrder(found || null);
    setSearched(true);

    if (!found) {
      toast.error('Order not found. Try: ORD001, ORD002, or ORD003');
    }
  };

  const getStatusIndex = (status: string) => {
    return statusSteps.findIndex(s => s.key === status);
  };

  const handleWhatsAppContact = () => {
    const message = order 
      ? `Hi! I want to check my order status.\n\nOrder ID: ${order.id}\nItems: ${order.items.join(', ')}`
      : 'Hi! I want to track my order.';
    window.open(`https://wa.me/919555833514?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Track Your Order | Anju Mahto Gifts</title>
        <meta name="description" content="Track your gift order status in real-time. Get updates on your Valentine's Day delivery." />
      </Helmet>

      <Header />
      <CartDrawer />
      <WishlistDrawer />
      <AuthModal />

      <main className="min-h-screen bg-background pt-20">
        <div className="container mx-auto px-4 py-12">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-display text-foreground mb-4">
              Track Your <span className="text-primary">Order</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Enter your order ID to see real-time updates on your gift delivery
            </p>
          </div>

          {/* Search Box */}
          <Card className="max-w-2xl mx-auto mb-12 shadow-elegant">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Enter Order ID (e.g., ORD001)"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    className="pl-10"
                  />
                </div>
                <Button variant="hero" onClick={handleSearch}>
                  Track Order
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-3 text-center">
                Try demo orders: ORD001, ORD002, or ORD003
              </p>
            </CardContent>
          </Card>

          {/* Order Status */}
          {searched && (
            order ? (
              <Card className="max-w-4xl mx-auto shadow-elegant animate-fade-in">
                <CardHeader className="border-b border-border">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl font-display">
                        Order #{order.id}
                      </CardTitle>
                      <p className="text-muted-foreground mt-1">
                        Placed on {new Date(order.orderDate).toLocaleDateString('en-IN', { 
                          year: 'numeric', month: 'long', day: 'numeric' 
                        })}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={handleWhatsAppContact}>
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Contact Support
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6 space-y-8">
                  {/* Progress Steps */}
                  <div className="relative">
                    <div className="flex justify-between">
                      {statusSteps.map((step, index) => {
                        const StatusIcon = step.icon;
                        const currentIndex = getStatusIndex(order.status);
                        const isComplete = index <= currentIndex;
                        const isCurrent = index === currentIndex;

                        return (
                          <div key={step.key} className="flex flex-col items-center flex-1">
                            <div
                              className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all ${
                                isComplete
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-muted text-muted-foreground'
                              } ${isCurrent ? 'ring-4 ring-primary/30 scale-110' : ''}`}
                            >
                              <StatusIcon className="h-6 w-6" />
                            </div>
                            <span className={`text-sm text-center font-medium ${
                              isComplete ? 'text-foreground' : 'text-muted-foreground'
                            }`}>
                              {step.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    {/* Progress Line */}
                    <div className="absolute top-6 left-0 right-0 h-0.5 bg-muted -z-10 mx-12">
                      <div
                        className="h-full bg-primary transition-all duration-500"
                        style={{ width: `${(getStatusIndex(order.status) / 3) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold text-foreground">Order Items</h3>
                      <ul className="space-y-2">
                        {order.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-muted-foreground">
                            <span className="w-2 h-2 rounded-full bg-primary" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2 border-t border-border">
                        <span className="text-foreground font-semibold">Total: ₹{order.total}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-semibold text-foreground">Delivery Information</h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-primary mt-0.5" />
                          <span className="text-muted-foreground">{order.address}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock className="h-5 w-5 text-primary" />
                          <span className="text-muted-foreground">
                            Expected by {new Date(order.estimatedDelivery).toLocaleDateString('en-IN', {
                              year: 'numeric', month: 'long', day: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-primary" />
                          <span className="text-muted-foreground">+91 9555833514</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="max-w-2xl mx-auto text-center py-12 shadow-elegant">
                <CardContent>
                  <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">Order Not Found</h3>
                  <p className="text-muted-foreground mb-6">
                    We couldn't find an order with that ID. Please check your order confirmation.
                  </p>
                  <Button variant="whatsapp" onClick={handleWhatsAppContact}>
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact via WhatsApp
                  </Button>
                </CardContent>
              </Card>
            )
          )}

          {/* Help Section */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-display text-foreground mb-4">Need Help?</h2>
            <p className="text-muted-foreground mb-6">
              Contact us directly on WhatsApp for quick support
            </p>
            <Button variant="whatsapp" size="lg" onClick={handleWhatsAppContact}>
              <MessageCircle className="h-5 w-5 mr-2" />
              Chat with Us
            </Button>
          </div>
        </div>

        <Footer />
      </main>
    </>
  );
}
