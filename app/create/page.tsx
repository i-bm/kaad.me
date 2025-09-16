"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowRight,
  User,
  Mail,
  Phone,
  MapPin,
  Building,
  Linkedin,
  Instagram,
  Globe,
  Camera,
  Plus,
  Briefcase,
  Users,
  FileText,
  Type,
  Link,
  Home,
  X,
  Facebook,
  Youtube,
  Twitch,
  Check,
  Palette,
  Layout,
  Save,
  Github,
  MessageCircle,
  Video
} from "lucide-react";

const steps = [
  { id: 1, title: "Customize your card", number: 1 },
  { id: 2, title: "Create an account", number: 2 },
  { id: 3, title: "Get your card", number: 3 },
];

const layouts = [
  {
    id: "classic",
    name: "Classic",
    description: "Traditional business card",
    design: "standard"
  },
  {
    id: "modern",
    name: "Modern",
    description: "Minimal with large profile",
    design: "centered"
  },
  {
    id: "creative",
    name: "Creative",
    description: "Side profile layout",
    design: "sidebar"
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean text-focused",
    design: "text-focused"
  }
];

const colorSchemes = [
  {
    id: "teal",
    name: "Teal",
    primary: "from-teal-500 to-teal-600",
    accent: "text-teal-600",
    badge: "bg-teal-500",
    iconBg: "bg-teal-100",
    iconColor: "text-teal-600"
  },
  {
    id: "blue",
    name: "Blue",
    primary: "from-blue-400 to-blue-600",
    accent: "text-blue-600",
    badge: "bg-blue-500",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600"
  },
  {
    id: "purple",
    name: "Purple",
    primary: "from-purple-500 to-purple-700",
    accent: "text-purple-600",
    badge: "bg-purple-500",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600"
  },
  {
    id: "red",
    name: "Red",
    primary: "from-red-500 to-red-600",
    accent: "text-red-600",
    badge: "bg-red-500",
    iconBg: "bg-red-100",
    iconColor: "text-red-600"
  },
  {
    id: "green",
    name: "Green",
    primary: "from-green-500 to-green-600",
    accent: "text-green-600",
    badge: "bg-green-500",
    iconBg: "bg-green-100",
    iconColor: "text-green-600"
  },
  {
    id: "orange",
    name: "Orange",
    primary: "from-orange-500 to-orange-600",
    accent: "text-orange-600",
    badge: "bg-orange-500",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600"
  },
  {
    id: "pink",
    name: "Pink",
    primary: "from-pink-500 to-pink-600",
    accent: "text-pink-600",
    badge: "bg-pink-500",
    iconBg: "bg-pink-100",
    iconColor: "text-pink-600"
  },
  {
    id: "indigo",
    name: "Indigo",
    primary: "from-indigo-500 to-indigo-600",
    accent: "text-indigo-600",
    badge: "bg-indigo-500",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600"
  },
  {
    id: "gray",
    name: "Gray",
    primary: "from-gray-500 to-gray-700",
    accent: "text-gray-600",
    badge: "bg-gray-500",
    iconBg: "bg-gray-100",
    iconColor: "text-gray-600"
  }
];

export default function CreateCard() {
  const currentStep = 1;
  const [selectedLayout, setSelectedLayout] = useState("classic");
  const [selectedColorScheme, setSelectedColorScheme] = useState("teal");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState("");
  const [uploadingImage, setUploadingImage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    // Profile Info
    firstName: "David",
    lastName: "Park",
    title: "Licensed Real Estate Agent",
    company: "Park Realty Inc.",
    bio: "",
    profileImage: "",
    coverImage: "",
    companyLogo: "",
    department: "",
    accreditations: "",
    headline: "",
    
    // Contact Details
    email: "david@parkrealty.co",
    phone: "(202) 919-0151",
    website: "https://parkrealty.co",
    address: "",
    link: "",
    
    // Social Links
    linkedin: "https://linkedin.com/in/davidpark",
    twitter: "https://twitter.com/davidpark",
    instagram: "",
    github: "",
    facebook: "",
    youtube: "",
    snapchat: "",
    tiktok: "",
    threads: "",
    twitch: "",
  });

  const handleFieldClick = (fieldId: string) => {
    setEditingField(fieldId);
    if (fieldId === "name") {
      setTempValue(`${formData.firstName} ${formData.lastName}`.trim());
    } else {
      setTempValue(formData[fieldId as keyof typeof formData] || "");
    }
    setIsModalOpen(true);
  };

  const handleSaveField = () => {
    if (editingField) {
      if (editingField === "name") {
        const nameParts = tempValue.trim().split(" ");
        setFormData(prev => ({
          ...prev,
          firstName: nameParts[0] || "",
          lastName: nameParts.slice(1).join(" ") || ""
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [editingField]: tempValue
        }));
      }
    }
    setIsModalOpen(false);
    setEditingField(null);
    setTempValue("");
  };

  const handleCancelEdit = () => {
    setIsModalOpen(false);
    setEditingField(null);
    setTempValue("");
  };

  const getFieldLabel = (fieldId: string) => {
    const allFields = [...personalFields, ...generalFields, ...socialFields];
    return allFields.find(field => field.id === fieldId)?.label || fieldId;
  };

  const getFieldIcon = (fieldId: string) => {
    const allFields = [...personalFields, ...generalFields, ...socialFields];
    return allFields.find(field => field.id === fieldId)?.icon || User;
  };

  const handleImageUpload = (imageType: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadingImage(imageType);
      // Simulate upload process
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setFormData(prev => ({
          ...prev,
          [imageType]: result
        }));
        setUploadingImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const renderCardPreview = () => {
    const layout = layouts.find(l => l.id === selectedLayout);
    const colorScheme = colorSchemes.find(c => c.id === selectedColorScheme);
    
    switch (layout?.design) {
      case "centered":
        return (
          <Card className="w-full max-w-md mx-auto shadow-2xl border-0 bg-white rounded-2xl overflow-hidden">
            {/* Cover Photo */}
            <div className={`relative h-40 bg-gradient-to-br ${colorScheme?.primary}`}>
              {formData.coverImage ? (
                <img src={formData.coverImage} alt="Cover" className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${colorScheme?.primary}`} />
              )}
              <div className="absolute top-4 right-4">
                <Badge className={`${colorScheme?.badge} text-white rounded-md px-3 py-1`}>
                  <Home className="w-4 h-4 mr-1" />
                  {formData.company || "Company"}
                </Badge>
              </div>
            </div>
            
            {/* Large Profile Picture */}
            <div className="relative -mt-20 mb-8">
              <div className="w-28 h-28 bg-gray-200 rounded-full mx-auto border-4 border-white flex items-center justify-center overflow-hidden">
                {formData.profileImage ? (
                  <img src={formData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-14 h-14 text-gray-400" />
                )}
              </div>
            </div>
            
            {/* Card Content */}
            <CardContent className="text-center pb-8 px-6">
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {formData.firstName} {formData.lastName}
              </h3>
              <p className="text-gray-600 mb-1">{formData.title}</p>
              {formData.department && (
                <p className="text-gray-500 text-sm mb-1">{formData.department}</p>
              )}
              <p className="text-gray-500 text-sm mb-6">{formData.company}</p>
              {formData.headline && (
                <p className="text-gray-600 text-sm mb-4 italic">&ldquo;{formData.headline}&rdquo;</p>
              )}
              {formData.accreditations && (
                <p className="text-gray-500 text-xs mb-4">{formData.accreditations}</p>
              )}
              
              <div className="space-y-3 text-left">
                {formData.email && (
                  <div className="flex items-center space-x-3">
                    <Mail className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    <div>
                      <p className="text-sm font-medium">{formData.email}</p>
                      <p className="text-xs text-gray-500">Email</p>
                    </div>
                  </div>
                )}
                {formData.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    <div>
                      <p className="text-sm font-medium">{formData.phone}</p>
                      <p className="text-xs text-gray-500">Cell phone</p>
                    </div>
                  </div>
                )}
                {formData.website && (
                  <div className="flex items-center space-x-3">
                    <Globe className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    <div>
                      <p className="text-sm font-medium">{formData.website}</p>
                    </div>
                  </div>
                )}
                {formData.link && (
                  <div className="flex items-center space-x-3">
                    <Link className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    <div>
                      <p className="text-sm font-medium">{formData.link}</p>
                    </div>
                  </div>
                )}
                {formData.address && (
                  <div className="flex items-center space-x-3">
                    <MapPin className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    <div>
                      <p className="text-sm font-medium">{formData.address}</p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Social Links */}
              {(formData.linkedin || formData.twitter || formData.instagram || formData.github || formData.facebook || formData.youtube) && (
                <div className="flex justify-center space-x-3 pt-4 border-t border-gray-200">
                  {formData.linkedin && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.twitter && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.instagram && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Instagram className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.github && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Github className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.facebook && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Facebook className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.youtube && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Youtube className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        );

      case "sidebar":
        return (
          <Card className="w-full max-w-md mx-auto shadow-2xl border-0 bg-white rounded-2xl overflow-hidden">
            <div className="flex">
              {/* Left Sidebar with Profile */}
              <div className={`w-24 bg-gradient-to-b ${colorScheme?.primary} p-5 flex flex-col items-center`}>
                <div className="w-18 h-18 bg-white rounded-full flex items-center justify-center overflow-hidden mb-5">
                  {formData.profileImage ? (
                    <img src={formData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-10 h-10 text-gray-400" />
                  )}
                </div>
                {formData.companyLogo && (
                  <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center overflow-hidden">
                    <img src={formData.companyLogo} alt="Logo" className="w-full h-full object-contain" />
                  </div>
                )}
              </div>
              
              {/* Right Content */}
              <div className="flex-1 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {formData.firstName} {formData.lastName}
                </h3>
                <p className="text-gray-600 text-sm mb-2">{formData.title}</p>
                {formData.department && (
                  <p className="text-gray-500 text-xs mb-1">{formData.department}</p>
                )}
                <p className="text-gray-500 text-xs mb-4">{formData.company}</p>
                {formData.headline && (
                  <p className="text-gray-600 text-xs mb-2 italic">&ldquo;{formData.headline}&rdquo;</p>
                )}
                {formData.accreditations && (
                  <p className="text-gray-500 text-xs mb-2">{formData.accreditations}</p>
                )}
                
                <div className="space-y-2">
                  {formData.email && (
                    <div className="flex items-center space-x-2">
                      <Mail className={`w-3 h-3 ${colorScheme?.iconColor}`} />
                      <p className="text-xs">{formData.email}</p>
                    </div>
                  )}
                  {formData.phone && (
                    <div className="flex items-center space-x-2">
                      <Phone className={`w-3 h-3 ${colorScheme?.iconColor}`} />
                      <p className="text-xs">{formData.phone}</p>
                    </div>
                  )}
                  {formData.link && (
                    <div className="flex items-center space-x-2">
                      <Link className={`w-3 h-3 ${colorScheme?.iconColor}`} />
                      <p className="text-xs">{formData.link}</p>
                    </div>
                  )}
                  {formData.address && (
                    <div className="flex items-center space-x-2">
                      <MapPin className={`w-3 h-3 ${colorScheme?.iconColor}`} />
                      <p className="text-xs">{formData.address}</p>
                    </div>
                  )}
                </div>
                
                {/* Social Links */}
                {(formData.linkedin || formData.twitter || formData.instagram) && (
                  <div className="flex space-x-1 pt-2">
                    {formData.linkedin && (
                      <Button size="icon" variant="ghost" className="w-6 h-6 text-white hover:bg-white/20">
                        <Linkedin className="w-3 h-3" />
                      </Button>
                    )}
                    {formData.twitter && (
                      <Button size="icon" variant="ghost" className="w-6 h-6 text-white hover:bg-white/20">
                        <X className="w-3 h-3" />
                      </Button>
                    )}
                    {formData.instagram && (
                      <Button size="icon" variant="ghost" className="w-6 h-6 text-white hover:bg-white/20">
                        <Instagram className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Card>
        );

      case "text-focused":
        return (
          <Card className="w-full max-w-md mx-auto shadow-2xl border-0 bg-white rounded-2xl overflow-hidden">
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                  {formData.companyLogo ? (
                    <img src={formData.companyLogo} alt="Logo" className="w-full h-full object-contain" />
                  ) : (
                    <Building className="w-6 h-6 text-gray-400" />
                  )}
                </div>
                <Badge className={`${colorScheme?.badge} text-white rounded-md px-3 py-1`}>
                  {formData.company || "Company"}
                </Badge>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {formData.firstName} {formData.lastName}
              </h3>
              <p className="text-gray-600 mb-2">{formData.title}</p>
              {formData.department && (
                <p className="text-gray-500 text-sm mb-2">{formData.department}</p>
              )}
              {formData.headline && (
                <p className="text-gray-600 text-sm mb-2 italic">&ldquo;{formData.headline}&rdquo;</p>
              )}
              {formData.accreditations && (
                <p className="text-gray-500 text-xs mb-4">{formData.accreditations}</p>
              )}
              
              <div className="space-y-3">
                {formData.email && (
                  <div className="flex items-center space-x-3">
                    <Mail className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    <p className="text-sm">{formData.email}</p>
                  </div>
                )}
                {formData.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    <p className="text-sm">{formData.phone}</p>
                  </div>
                )}
                {formData.website && (
                  <div className="flex items-center space-x-3">
                    <Globe className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    <p className="text-sm">{formData.website}</p>
                  </div>
                )}
                {formData.link && (
                  <div className="flex items-center space-x-3">
                    <Link className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    <p className="text-sm">{formData.link}</p>
                  </div>
                )}
                {formData.address && (
                  <div className="flex items-center space-x-3">
                    <MapPin className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    <p className="text-sm">{formData.address}</p>
                  </div>
                )}
              </div>
              
              {/* Social Links */}
              {(formData.linkedin || formData.twitter || formData.instagram || formData.github) && (
                <div className="flex justify-center space-x-3 pt-4 border-t border-gray-200">
                  {formData.linkedin && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.twitter && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.instagram && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Instagram className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.github && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Github className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              )}
            </div>
          </Card>
        );

      default: // standard/classic
        return (
          <Card className="w-full max-w-md mx-auto shadow-2xl border-0 bg-white rounded-2xl overflow-hidden">
            {/* Cover Photo */}
            <div className={`relative h-48 bg-gradient-to-br ${colorScheme?.primary}`}>
              {formData.coverImage ? (
                <img src={formData.coverImage} alt="Cover" className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${colorScheme?.primary}`} />
              )}
            </div>
            
            {/* Profile Picture and Logo Row */}
            <div className="relative -mt-15 mb-10 px-0 flex items-center justify-between pl-6 pr-6">
              {/* Profile Picture */}
              <div className="w-28 h-28 bg-gray-200 rounded-full border-3 border-white flex items-center justify-center overflow-hidden mr-6">
                {formData.profileImage ? (
                  <img src={formData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-14 h-14 text-gray-400" />
                )}
              </div>
              
              {/* Company Logo */}
              <div className="flex items-center">
                {formData.companyLogo ? (
                  <div className="bg-white rounded-lg px-4 py-3 flex items-center shadow-sm">
                    <img src={formData.companyLogo} alt="Company Logo" className="h-10 w-auto object-contain" />
                  </div>
                ) : (
                  <Badge className={`bg-white ${colorScheme?.accent} rounded-lg px-4 py-3 shadow-sm text-base`}>
                    {formData.company || "Company"}
                  </Badge>
                )}
              </div>
            </div>
            
            {/* Card Content - Left Aligned */}
            <CardContent className="px-8 pb-8 text-left">
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {formData.firstName} {formData.lastName}
              </h3>
              <p className="text-gray-600 mb-1">{formData.title}</p>
              {formData.department && (
                <p className="text-gray-500 text-sm mb-1">{formData.department}</p>
              )}
              <p className="text-gray-500 text-sm mb-6">{formData.company}</p>
              {formData.headline && (
                <p className="text-gray-600 text-sm mb-4 italic">&ldquo;{formData.headline}&rdquo;</p>
              )}
              {formData.accreditations && (
                <p className="text-gray-500 text-xs mb-4">{formData.accreditations}</p>
              )}
              
              <div className="space-y-3 mb-6">
                {formData.email && (
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${colorScheme?.iconBg} rounded-full flex items-center justify-center`}>
                      <Mail className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{formData.email}</p>
                        <p className="text-xs text-gray-500">Work</p>
                      </div>
                  </div>
                )}
                {formData.phone && (
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${colorScheme?.iconBg} rounded-full flex items-center justify-center`}>
                      <Phone className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{formData.phone}</p>
                      <p className="text-xs text-gray-500">Mobile</p>
                    </div>
                  </div>
                )}
                {formData.website && (
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${colorScheme?.iconBg} rounded-full flex items-center justify-center`}>
                      <Globe className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{formData.website}</p>
                    </div>
                  </div>
                )}
                {formData.link && (
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${colorScheme?.iconBg} rounded-full flex items-center justify-center`}>
                      <Link className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{formData.link}</p>
                    </div>
                  </div>
                )}
                {formData.address && (
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${colorScheme?.iconBg} rounded-full flex items-center justify-center`}>
                      <MapPin className={`w-4 h-4 ${colorScheme?.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{formData.address}</p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Social Links */}
              {(formData.linkedin || formData.twitter || formData.instagram || formData.github || formData.facebook || formData.youtube) && (
                <div className="flex justify-center space-x-3 pt-4 border-t border-gray-200">
                  {formData.linkedin && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.twitter && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.instagram && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Instagram className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.github && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Github className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.facebook && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Facebook className="w-4 h-4" />
                    </Button>
                  )}
                  {formData.youtube && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Youtube className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        );
    }
  };


  const personalFields = [
    { id: "name", label: "Name", icon: User },
    { id: "title", label: "Job title", icon: Briefcase },
    { id: "department", label: "Department", icon: Users },
    { id: "company", label: "Company name", icon: Building },
    { id: "accreditations", label: "Accreditations", icon: FileText },
    { id: "headline", label: "Headline", icon: Type },
  ];

  const generalFields = [
    { id: "email", label: "Email", icon: Mail },
    { id: "phone", label: "Phone", icon: Phone },
    { id: "website", label: "Company URL", icon: Globe },
    { id: "link", label: "Link", icon: Link },
    { id: "address", label: "Address", icon: MapPin },
  ];

  const socialFields = [
    { id: "twitter", label: "X", icon: X },
    { id: "instagram", label: "Instagram", icon: Instagram },
    { id: "threads", label: "Threads", icon: MessageCircle },
    { id: "linkedin", label: "LinkedIn", icon: Linkedin },
    { id: "facebook", label: "Facebook", icon: Facebook },
    { id: "youtube", label: "YouTube", icon: Youtube },
    { id: "snapchat", label: "Snapchat", icon: Camera },
    { id: "tiktok", label: "TikTok", icon: Video },
    { id: "twitch", label: "Twitch", icon: Twitch },
    { id: "github", label: "GitHub", icon: Github },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">K</span>
              </div>
              <span className="text-xl font-bold text-primary">Kaad</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" asChild>
                <a href="/dashboard">Dashboard</a>
              </Button>
              <Button variant="ghost">Cancel</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Live Preview - Left Side */}
          <div className="order-2 lg:order-1">
            <div className="sticky top-24">
              {renderCardPreview()}
            </div>
          </div>

          {/* Form Content - Right Side */}
          <div className="order-1 lg:order-2">
            {/* Stepper */}
            <div className="flex items-center justify-center mb-8">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step.id 
                      ? "bg-teal-500 text-white" 
                      : "bg-gray-200 text-gray-600"
                  }`}>
                    {step.number}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    currentStep >= step.id ? "text-teal-500" : "text-gray-600"
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className="w-8 h-0.5 bg-gray-200 mx-4"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Main Content */}
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your first card</h1>
              <p className="text-gray-600 mb-8">Ready to design your card? Pick a field below to get started!</p>
              
              {/* Layout Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Choose Layout</h2>
                  <Layout className="w-5 h-5 text-gray-400" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {layouts.map((layout) => (
                    <div
                      key={layout.id}
                      className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                        selectedLayout === layout.id
                          ? "border-primary bg-primary/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedLayout(layout.id)}
                    >
                      <div className="w-full h-16 rounded-lg mb-3 bg-gray-100 flex items-center justify-center">
                        {layout.design === "centered" && (
                          <div className="w-8 h-8 bg-blue-400 rounded-full border-2 border-white"></div>
                        )}
                        {layout.design === "sidebar" && (
                          <div className="flex w-full h-full">
                            <div className="w-1/3 bg-blue-400 rounded-l-lg"></div>
                            <div className="w-2/3 bg-white rounded-r-lg border border-gray-200"></div>
                          </div>
                        )}
                        {layout.design === "text-focused" && (
                          <div className="w-full h-full bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                            <div className="w-6 h-6 bg-gray-300 rounded"></div>
                          </div>
                        )}
                        {layout.design === "standard" && (
                          <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg relative">
                            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white rounded-full border-2 border-gray-200"></div>
                          </div>
                        )}
                      </div>
                      <h3 className="font-medium text-sm">{layout.name}</h3>
                      <p className="text-xs text-gray-500">{layout.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Color Scheme Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Choose Color Scheme</h2>
                  <Palette className="w-5 h-5 text-gray-400" />
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {colorSchemes.map((scheme) => (
                    <div
                      key={scheme.id}
                      className={`border-2 rounded-xl p-3 cursor-pointer transition-all ${
                        selectedColorScheme === scheme.id
                          ? "border-primary bg-primary/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedColorScheme(scheme.id)}
                    >
                      <div className={`w-full h-12 rounded-lg bg-gradient-to-br ${scheme.primary} mb-2 flex items-center justify-center`}>
                        <div className="w-6 h-6 bg-white rounded-full border border-gray-200"></div>
                      </div>
                      <h3 className="font-medium text-xs text-center">{scheme.name}</h3>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Images Section */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Add images</h2>
                  <Palette className="w-5 h-5 text-gray-400" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-primary transition-colors cursor-pointer relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload("companyLogo", e)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {formData.companyLogo ? (
                      <div className="w-12 h-12 mx-auto mb-2 rounded-lg overflow-hidden">
                        <img src={formData.companyLogo} alt="Company Logo" className="w-full h-full object-contain" />
                      </div>
                    ) : (
                      <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    )}
                    <p className="text-sm text-gray-600">Company Logo</p>
                    {uploadingImage === "companyLogo" && (
                      <p className="text-xs text-primary mt-1">Uploading...</p>
                    )}
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-primary transition-colors cursor-pointer relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload("profileImage", e)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {formData.profileImage ? (
                      <div className="w-12 h-12 mx-auto mb-2 rounded-full overflow-hidden">
                        <img src={formData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    )}
                    <p className="text-sm text-gray-600">Profile Picture</p>
                    {uploadingImage === "profileImage" && (
                      <p className="text-xs text-primary mt-1">Uploading...</p>
                    )}
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-primary transition-colors cursor-pointer relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload("coverImage", e)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {formData.coverImage ? (
                      <div className="w-12 h-12 mx-auto mb-2 rounded-lg overflow-hidden">
                        <img src={formData.coverImage} alt="Cover" className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    )}
                    <p className="text-sm text-gray-600">Cover Photo</p>
                    {uploadingImage === "coverImage" && (
                      <p className="text-xs text-primary mt-1">Uploading...</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Add Your Details Section */}
              <div className="mb-8">
                <h2 className="text-lg font-semibold mb-4">Add your details</h2>
                
                {/* Personal */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Personal</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {personalFields.map((field) => {
                      const Icon = field.icon;
                      return (
                        <Button
                          key={field.id}
                          variant="outline"
                          className="h-20 flex flex-col items-center justify-center rounded-xl hover:bg-primary/10 hover:border-primary hover:text-primary transition-colors relative"
                          onClick={() => handleFieldClick(field.id)}
                        >
                          <Icon className="w-5 h-5 mb-2" />
                          <span className="text-xs">{field.label}</span>
                          {(() => {
                            if (field.id === "name") {
                              return (formData.firstName || formData.lastName) && (
                                <Check className="w-3 h-3 text-green-500 absolute top-1 right-1" />
                              );
                            }
                            return formData[field.id as keyof typeof formData] && (
                              <Check className="w-3 h-3 text-green-500 absolute top-1 right-1" />
                            );
                          })()}
                        </Button>
                      );
                    })}
                  </div>
                </div>

                {/* General */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">General</h3>
                  <div className="grid grid-cols-5 gap-3">
                    {generalFields.map((field) => {
                      const Icon = field.icon;
                      return (
                        <Button
                          key={field.id}
                          variant="outline"
                          className="h-20 flex flex-col items-center justify-center rounded-xl hover:bg-primary/10 hover:border-primary hover:text-primary transition-colors relative"
                          onClick={() => handleFieldClick(field.id)}
                        >
                          <Icon className="w-5 h-5 mb-2" />
                          <span className="text-xs">{field.label}</span>
                          {(() => {
                            if (field.id === "name") {
                              return (formData.firstName || formData.lastName) && (
                                <Check className="w-3 h-3 text-green-500 absolute top-1 right-1" />
                              );
                            }
                            return formData[field.id as keyof typeof formData] && (
                              <Check className="w-3 h-3 text-green-500 absolute top-1 right-1" />
                            );
                          })()}
                        </Button>
                      );
                    })}
                  </div>
                </div>

                {/* Social */}
                <div className="mb-8">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Social</h3>
                  <div className="grid grid-cols-5 gap-3">
                    {socialFields.map((field) => {
                      const Icon = field.icon;
                      return (
                        <Button
                          key={field.id}
                          variant="outline"
                          className="h-20 flex flex-col items-center justify-center rounded-xl hover:bg-primary/10 hover:border-primary hover:text-primary transition-colors relative"
                          onClick={() => handleFieldClick(field.id)}
                        >
                          <Icon className="w-5 h-5 mb-2" />
                          <span className="text-xs">{field.label}</span>
                          {(() => {
                            if (field.id === "name") {
                              return (formData.firstName || formData.lastName) && (
                                <Check className="w-3 h-3 text-green-500 absolute top-1 right-1" />
                              );
                            }
                            return formData[field.id as keyof typeof formData] && (
                              <Check className="w-3 h-3 text-green-500 absolute top-1 right-1" />
                            );
                          })()}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center">
                <p className="text-xs text-gray-500">
                  By continuing, you agree to our{" "}
                  <a href="#" className="text-primary hover:underline">Privacy Policy</a>{" "}
                  and{" "}
                  <a href="#" className="text-primary hover:underline">Terms of Service</a>
                </p>
                <Button size="lg" className="px-8" asChild>
                  <a href="/login">
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Field Input */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                {editingField && (() => {
                  const Icon = getFieldIcon(editingField);
                  return <Icon className="w-5 h-5 text-primary" />;
                })()}
                <h3 className="text-lg font-semibold">
                  {editingField ? getFieldLabel(editingField) : "Edit Field"}
                </h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancelEdit}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              {editingField === "bio" ? (
                <Textarea
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  placeholder="Enter your bio..."
                  className="min-h-[100px]"
                />
              ) : (
                <Input
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  placeholder={`Enter ${editingField ? getFieldLabel(editingField).toLowerCase() : "value"}...`}
                />
              )}
              
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={handleCancelEdit}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveField}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
