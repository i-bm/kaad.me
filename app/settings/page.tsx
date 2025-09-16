"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/navigation";
import { 
  User,
  Mail,
  Phone,
  MapPin,
  Building,
  Globe,
  Bell,
  Shield,
  Palette,
  Upload,
  Save,
  LogOut,
  Eye,
  EyeOff,
  Camera,
  Trash2,
  Download,
  Settings as SettingsIcon,
  CreditCard,
  Users,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@company.com",
    phone: "+1 (555) 123-4567",
    company: "TechCorp Inc.",
    title: "Senior Product Manager",
    location: "San Francisco, CA",
    website: "https://johndoe.com",
    bio: "Experienced product manager with a passion for building great user experiences.",
    profileImage: "",
  });

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: "public",
    showEmail: true,
    showPhone: true,
    showLocation: true,
    allowConnections: true,
    emailNotifications: true,
    pushNotifications: true,
  });

  const [themeSettings, setThemeSettings] = useState({
    primaryColor: "#0F172A",
    secondaryColor: "#2563EB",
    accentColor: "#FACC15",
    cardStyle: "modern",
    fontFamily: "sans-serif",
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "privacy", label: "Privacy", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "account", label: "Account", icon: SettingsIcon },
  ];

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handlePrivacyChange = (field: string, value: any) => {
    setPrivacySettings(prev => ({ ...prev, [field]: value }));
  };

  const handleThemeChange = (field: string, value: string) => {
    setThemeSettings(prev => ({ ...prev, [field]: value }));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-muted/20 rounded-full mx-auto mb-4 flex items-center justify-center relative">
                {profileData.profileImage ? (
                  <img src={profileData.profileImage} alt="Profile" className="w-24 h-24 rounded-full object-cover" />
                ) : (
                  <User className="w-12 h-12 text-muted-foreground" />
                )}
                <Button size="icon" className="absolute bottom-0 right-0 w-8 h-8">
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Upload Photo
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">First Name</label>
                <Input
                  value={profileData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Last Name</label>
                <Input
                  value={profileData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                type="email"
                value={profileData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <Input
                value={profileData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Job Title</label>
              <Input
                value={profileData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Company</label>
              <Input
                value={profileData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Location</label>
              <Input
                value={profileData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Website</label>
              <Input
                value={profileData.website}
                onChange={(e) => handleInputChange("website", e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Bio</label>
              <Textarea
                rows={4}
                value={profileData.bio}
                onChange={(e) => handleInputChange("bio", e.target.value)}
              />
            </div>
            
            <div className="flex justify-end">
              <Button>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        );

      case "privacy":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Profile Visibility</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Profile Visibility</p>
                    <p className="text-sm text-muted-foreground">Who can see your profile</p>
                  </div>
                  <select
                    value={privacySettings.profileVisibility}
                    onChange={(e) => handlePrivacyChange("profileVisibility", e.target.value)}
                    className="px-3 py-2 border border-border rounded-lg bg-background"
                  >
                    <option value="public">Public</option>
                    <option value="connections">Connections Only</option>
                    <option value="private">Private</option>
                  </select>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Show Email</p>
                    <p className="text-sm text-muted-foreground">Display email on your card</p>
                  </div>
                  <Button
                    variant={privacySettings.showEmail ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePrivacyChange("showEmail", !privacySettings.showEmail)}
                  >
                    {privacySettings.showEmail ? "Visible" : "Hidden"}
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Show Phone</p>
                    <p className="text-sm text-muted-foreground">Display phone number on your card</p>
                  </div>
                  <Button
                    variant={privacySettings.showPhone ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePrivacyChange("showPhone", !privacySettings.showPhone)}
                  >
                    {privacySettings.showPhone ? "Visible" : "Hidden"}
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Show Location</p>
                    <p className="text-sm text-muted-foreground">Display location on your card</p>
                  </div>
                  <Button
                    variant={privacySettings.showLocation ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePrivacyChange("showLocation", !privacySettings.showLocation)}
                  >
                    {privacySettings.showLocation ? "Visible" : "Hidden"}
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Allow Connections</p>
                    <p className="text-sm text-muted-foreground">Let others connect with you</p>
                  </div>
                  <Button
                    variant={privacySettings.allowConnections ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePrivacyChange("allowConnections", !privacySettings.allowConnections)}
                  >
                    {privacySettings.allowConnections ? "Enabled" : "Disabled"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      case "appearance":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Theme Colors</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Primary Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={themeSettings.primaryColor}
                      onChange={(e) => handleThemeChange("primaryColor", e.target.value)}
                      className="w-12 h-10 border border-border rounded-lg"
                    />
                    <Input
                      value={themeSettings.primaryColor}
                      onChange={(e) => handleThemeChange("primaryColor", e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Secondary Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={themeSettings.secondaryColor}
                      onChange={(e) => handleThemeChange("secondaryColor", e.target.value)}
                      className="w-12 h-10 border border-border rounded-lg"
                    />
                    <Input
                      value={themeSettings.secondaryColor}
                      onChange={(e) => handleThemeChange("secondaryColor", e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Accent Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={themeSettings.accentColor}
                      onChange={(e) => handleThemeChange("accentColor", e.target.value)}
                      className="w-12 h-10 border border-border rounded-lg"
                    />
                    <Input
                      value={themeSettings.accentColor}
                      onChange={(e) => handleThemeChange("accentColor", e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Card Style</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Card Style</label>
                  <select
                    value={themeSettings.cardStyle}
                    onChange={(e) => handleThemeChange("cardStyle", e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  >
                    <option value="modern">Modern</option>
                    <option value="classic">Classic</option>
                    <option value="minimal">Minimal</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Font Family</label>
                  <select
                    value={themeSettings.fontFamily}
                    onChange={(e) => handleThemeChange("fontFamily", e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                  >
                    <option value="sans-serif">Sans Serif</option>
                    <option value="serif">Serif</option>
                    <option value="monospace">Monospace</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button>
                <Save className="w-4 h-4 mr-2" />
                Save Theme
              </Button>
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                  </div>
                  <Button
                    variant={privacySettings.emailNotifications ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePrivacyChange("emailNotifications", !privacySettings.emailNotifications)}
                  >
                    {privacySettings.emailNotifications ? "Enabled" : "Disabled"}
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive push notifications</p>
                  </div>
                  <Button
                    variant={privacySettings.pushNotifications ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePrivacyChange("pushNotifications", !privacySettings.pushNotifications)}
                  >
                    {privacySettings.pushNotifications ? "Enabled" : "Disabled"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      case "account":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Account Management</h3>
              <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg">
                  <h4 className="font-medium mb-2">Change Password</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-2">Current Password</label>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter current password"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">New Password</label>
                      <Input
                        type="password"
                        placeholder="Enter new password"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Confirm New Password</label>
                      <Input
                        type="password"
                        placeholder="Confirm new password"
                      />
                    </div>
                    <Button>Update Password</Button>
                  </div>
                </div>
                
                <div className="p-4 border border-border rounded-lg">
                  <h4 className="font-medium mb-2">Export Data</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Download a copy of your account data
                  </p>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export Data
                  </Button>
                </div>
                
                <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                  <h4 className="font-medium mb-2 text-red-800">Delete Account</h4>
                  <p className="text-sm text-red-600 mb-3">
                    Permanently delete your account and all associated data. This action cannot be undone.
                  </p>
                  <Button variant="destructive">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Account
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage="settings" />
      
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <nav className="space-y-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                          activeTab === tab.id
                            ? "bg-primary text-white"
                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className="w-4 h-4" />
                          <span>{tab.label}</span>
                        </div>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    );
                  })}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>{tabs.find(tab => tab.id === activeTab)?.label}</CardTitle>
              </CardHeader>
              <CardContent>
                {renderTabContent()}
              </CardContent>
            </Card>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
