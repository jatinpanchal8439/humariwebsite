import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useShop } from "@/context/ShopContext";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { AuthModal } from "@/components/AuthModal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { 
  MapPin, 
  Truck, 
  Gift, 
  CreditCard, 
  CalendarIcon, 
  Package,
  CheckCircle2,
  ArrowLeft,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

const deliveryOptions = [
  { id: "standard", name: "Standard Delivery", price: 49, days: "3-5 business days", icon: Truck },
  { id: "express", name: "Express Delivery", price: 99, days: "1-2 business days", icon: Package },
  { id: "same_day", name: "Same Day Delivery", price: 149, days: "Today (Order before 2 PM)", icon: Sparkles },
];

const timeSlots = [
  { id: "morning", label: "Morning (9 AM - 12 PM)" },
  { id: "afternoon", label: "Afternoon (12 PM - 5 PM)" },
  { id: "evening", label: "Evening (5 PM - 9 PM)" },
];

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useShop();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
    deliveryType: "standard",
    deliveryDate: undefined as Date | undefined,
    deliveryTimeSlot: "",
    giftWrap: false,
    giftMessage: "",
    paymentMethod: "cod",
  });

  const selectedDelivery = deliveryOptions.find(d => d.id === formData.deliveryType);
  const deliveryCharge = selectedDelivery?.price || 49;
  const giftWrapCharge = formData.giftWrap ? 29 : 0;
  const finalTotal = cartTotal + deliveryCharge + giftWrapCharge;

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    if (!formData.customerName.trim()) {
      toast({ title: "Error", description: "Please enter your name", variant: "destructive" });
      return false;
    }
    if (!formData.customerPhone.trim() || formData.customerPhone.length < 10) {
      toast({ title: "Error", description: "Please enter a valid phone number", variant: "destructive" });
      return false;
    }
    if (!formData.addressLine1.trim()) {
      toast({ title: "Error", description: "Please enter your address", variant: "destructive" });
      return false;
    }
    if (!formData.city.trim()) {
      toast({ title: "Error", description: "Please enter your city", variant: "destructive" });
      return false;
    }
    if (!formData.state.trim()) {
      toast({ title: "Error", description: "Please enter your state", variant: "destructive" });
      return false;
    }
    if (!formData.pincode.trim() || formData.pincode.length !== 6) {
      toast({ title: "Error", description: "Please enter a valid 6-digit pincode", variant: "destructive" });
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) return;
    if (cart.length === 0) {
      toast({ title: "Error", description: "Your cart is empty", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);

    try {
      const orderData = {
        customer_name: formData.customerName,
        customer_email: formData.customerEmail || null,
        customer_phone: formData.customerPhone,
        address_line1: formData.addressLine1,
        address_line2: formData.addressLine2 || null,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        landmark: formData.landmark || null,
        delivery_type: formData.deliveryType,
        delivery_date: formData.deliveryDate ? format(formData.deliveryDate, "yyyy-MM-dd") : null,
        delivery_time_slot: formData.deliveryTimeSlot || null,
        gift_wrap: formData.giftWrap,
        gift_message: formData.giftMessage || null,
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        subtotal: cartTotal,
        delivery_charge: deliveryCharge,
        total: finalTotal,
        payment_method: formData.paymentMethod,
      };

      const { data, error } = await supabase
        .from("orders")
        .insert([orderData])
        .select("order_number")
        .single();

      if (error) throw error;

      setOrderNumber(data.order_number);
      setOrderPlaced(true);
      clearCart();

      toast({
        title: "Order Placed Successfully! 🎉",
        description: `Your order ${data.order_number} has been confirmed.`,
      });
    } catch (error) {
      console.error("Order error:", error);
      toast({
        title: "Error",
        description: "Failed to place order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>Order Confirmed - AJ Valentine</title>
        </Helmet>
        <Header />
        
        <main className="container mx-auto px-4 py-16 mt-20">
          <div className="max-w-lg mx-auto text-center">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-in">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">Order Confirmed! 🎉</h1>
            <p className="text-muted-foreground mb-2">Thank you for your order!</p>
            <p className="text-lg font-semibold text-primary mb-6">Order Number: {orderNumber}</p>
            <p className="text-sm text-muted-foreground mb-8">
              We'll send you updates via WhatsApp on your registered number.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => navigate("/track-order")} className="gap-2">
                <Package className="w-4 h-4" />
                Track Order
              </Button>
              <Button variant="outline" onClick={() => navigate("/")}>
                Continue Shopping
              </Button>
            </div>
          </div>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>Checkout - AJ Valentine</title>
        </Helmet>
        <Header />
        
        <main className="container mx-auto px-4 py-16 mt-20">
          <div className="max-w-lg mx-auto text-center">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-6">Add some products to your cart to checkout.</p>
            <Button onClick={() => navigate("/")} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Checkout - AJ Valentine</title>
        <meta name="description" content="Complete your order with secure checkout" />
      </Helmet>

      <Header />
      <CartDrawer />
      <WishlistDrawer />
      <AuthModal />

      <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 mt-16 sm:mt-20">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 sm:mb-6 gap-2 text-sm sm:text-base" size="sm">
          <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
          Back
        </Button>

        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <Label htmlFor="name" className="text-sm sm:text-base">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      value={formData.customerName}
                      onChange={(e) => handleInputChange("customerName", e.target.value)}
                      className="text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-sm sm:text-base">Phone Number *</Label>
                    <Input
                      id="phone"
                      placeholder="10-digit mobile number"
                      value={formData.customerPhone}
                      onChange={(e) => handleInputChange("customerPhone", e.target.value)}
                      className="text-sm sm:text-base"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm sm:text-base">Email (Optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="For order updates"
                    value={formData.customerEmail}
                    onChange={(e) => handleInputChange("customerEmail", e.target.value)}
                    className="text-sm sm:text-base"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Delivery Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  Delivery Address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                <div>
                  <Label htmlFor="address1" className="text-sm sm:text-base">Address Line 1 *</Label>
                  <Input
                    id="address1"
                    placeholder="House no, Building, Street"
                    value={formData.addressLine1}
                    onChange={(e) => handleInputChange("addressLine1", e.target.value)}
                    className="text-sm sm:text-base"
                  />
                </div>
                <div>
                  <Label htmlFor="address2" className="text-sm sm:text-base">Address Line 2</Label>
                  <Input
                    id="address2"
                    placeholder="Area, Colony (Optional)"
                    value={formData.addressLine2}
                    onChange={(e) => handleInputChange("addressLine2", e.target.value)}
                    className="text-sm sm:text-base"
                  />
                </div>
                <div className="grid sm:grid-cols-3 gap-3 sm:gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State *</Label>
                    <Select value={formData.state} onValueChange={(v) => handleInputChange("state", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select State" />
                      </SelectTrigger>
                      <SelectContent>
                        {["Punjab", "Haryana", "Delhi", "Uttar Pradesh", "Rajasthan", "Maharashtra", "Gujarat", "Karnataka", "Tamil Nadu", "West Bengal", "Other"].map(state => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="pincode">Pincode *</Label>
                    <Input
                      id="pincode"
                      placeholder="6-digit"
                      maxLength={6}
                      value={formData.pincode}
                      onChange={(e) => handleInputChange("pincode", e.target.value.replace(/\D/g, ""))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="landmark">Landmark (Optional)</Label>
                  <Input
                    id="landmark"
                    placeholder="Near school, temple, etc."
                    value={formData.landmark}
                    onChange={(e) => handleInputChange("landmark", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Delivery Options */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-primary" />
                  Delivery Options
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <RadioGroup
                  value={formData.deliveryType}
                  onValueChange={(v) => handleInputChange("deliveryType", v)}
                  className="space-y-3"
                >
                  {deliveryOptions.map((option) => {
                    const Icon = option.icon;
                    return (
                      <label
                        key={option.id}
                        className={cn(
                          "flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all",
                          formData.deliveryType === option.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <RadioGroupItem value={option.id} />
                          <Icon className="w-5 h-5 text-primary" />
                          <div>
                            <p className="font-medium">{option.name}</p>
                            <p className="text-sm text-muted-foreground">{option.days}</p>
                          </div>
                        </div>
                        <span className="font-semibold">₹{option.price}</span>
                      </label>
                    );
                  })}
                </RadioGroup>

                <Separator />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Preferred Delivery Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.deliveryDate ? format(formData.deliveryDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={formData.deliveryDate}
                          onSelect={(date) => handleInputChange("deliveryDate", date)}
                          disabled={(date) => date < new Date()}
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label>Preferred Time Slot</Label>
                    <Select value={formData.deliveryTimeSlot} onValueChange={(v) => handleInputChange("deliveryTimeSlot", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time slot" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map(slot => (
                          <SelectItem key={slot.id} value={slot.id}>{slot.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Gift Options */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-primary" />
                  Gift Options
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <Checkbox
                    checked={formData.giftWrap}
                    onCheckedChange={(checked) => handleInputChange("giftWrap", checked)}
                  />
                  <div className="flex-1">
                    <p className="font-medium">Add Gift Wrapping</p>
                    <p className="text-sm text-muted-foreground">Beautiful gift wrap with ribbon (+₹29)</p>
                  </div>
                </label>
                {formData.giftWrap && (
                  <div className="animate-slide-up">
                    <Label htmlFor="giftMessage">Gift Message (Optional)</Label>
                    <Textarea
                      id="giftMessage"
                      placeholder="Write a personal message for your loved one..."
                      value={formData.giftMessage}
                      onChange={(e) => handleInputChange("giftMessage", e.target.value)}
                      rows={3}
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={formData.paymentMethod}
                  onValueChange={(v) => handleInputChange("paymentMethod", v)}
                  className="space-y-3"
                >
                  <label
                    className={cn(
                      "flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-all",
                      formData.paymentMethod === "cod"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <RadioGroupItem value="cod" />
                    <div>
                      <p className="font-medium">Cash on Delivery</p>
                      <p className="text-sm text-muted-foreground">Pay when you receive</p>
                    </div>
                  </label>
                  <label
                    className={cn(
                      "flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-all",
                      formData.paymentMethod === "online"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <RadioGroupItem value="online" />
                    <div>
                      <p className="font-medium">Pay via WhatsApp</p>
                      <p className="text-sm text-muted-foreground">UPI, Bank Transfer, or QR Code</p>
                    </div>
                  </label>
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Cart Items */}
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Pricing */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery ({selectedDelivery?.name})</span>
                    <span>₹{deliveryCharge}</span>
                  </div>
                  {formData.giftWrap && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Gift Wrap</span>
                      <span>₹{giftWrapCharge}</span>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">₹{finalTotal}</span>
                </div>

                <Button
                  className="w-full h-12 text-lg gap-2"
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Placing Order..."
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Place Order
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By placing this order, you agree to our Terms & Conditions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Checkout;
