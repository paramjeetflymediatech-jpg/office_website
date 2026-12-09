import React from "react";
import {
  ShoppingBag,
  BookOpen,
  ShieldCheck,
  Zap,
  Bell,
  Search,
  CreditCard,
  MapPin,
  Sparkles,
  Layers,
  Headphones,
  Heart,
  Calendar,
  Video,
  Award,
  BarChart3,
  Stethoscope,
  Utensils,
  GraduationCap,
  Plane,
  Dumbbell,
  Smartphone,
} from "lucide-react";
import type { MobileAppCategory, MobileAppFeature } from "@/data/mobileApps";

export function FeatureIcon({
  name,
  className = "w-6 h-6 text-[#ff9900]",
}: {
  name: MobileAppFeature["iconName"];
  className?: string;
}) {
  switch (name) {
    case "shopping":
      return <ShoppingBag className={className} />;
    case "book":
      return <BookOpen className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "zap":
      return <Zap className={className} />;
    case "bell":
      return <Bell className={className} />;
    case "search":
      return <Search className={className} />;
    case "creditCard":
      return <CreditCard className={className} />;
    case "mapPin":
      return <MapPin className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "headphones":
      return <Headphones className={className} />;
    case "heart":
      return <Heart className={className} />;
    case "calendar":
      return <Calendar className={className} />;
    case "video":
      return <Video className={className} />;
    case "award":
      return <Award className={className} />;
    case "barChart":
      return <BarChart3 className={className} />;
    default:
      return <Smartphone className={className} />;
  }
}

export function CategoryIcon({
  category,
  className = "w-5 h-5",
}: {
  category: MobileAppCategory;
  className?: string;
}) {
  switch (category) {
    case "E-Commerce":
      return <ShoppingBag className={className} />;
    case "Books":
      return <BookOpen className={className} />;
    case "Healthcare":
      return <Stethoscope className={className} />;
    case "Food & Delivery":
      return <Utensils className={className} />;
    case "Education":
      return <GraduationCap className={className} />;
    case "Travel & Booking":
      return <Plane className={className} />;
    case "Fitness & Wellness":
      return <Dumbbell className={className} />;
    case "Astrology":
      return <Sparkles className={className} />;
    default:
      return <Smartphone className={className} />;
  }
}
