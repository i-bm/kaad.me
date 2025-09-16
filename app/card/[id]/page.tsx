"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Share2, 
  Download, 
  QrCode, 
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  Globe,
  Github,
  Copy,
  ExternalLink,
  Heart,
  MessageCircle,
  ArrowLeft,
  MoreVertical,
  Eye,
  EyeOff
} from "lucide-react";

// Mock card data
const cardData = {
  id: "1",
  name: "John Doe",
  title: "Senior Product Manager",
  company: "TechCorp Inc.",
  email: "john.doe@techcorp.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  website: "https://johndoe.com",
  bio: "Experienced product manager with a passion for building great user experiences. I love working with cross-functional teams to deliver products that make a difference.",
  linkedin: "https://linkedin.com/in/johndoe",
  twitter: "https://twitter.com/johndoe",
  github: "https://github.com/johndoe",
  profileImage: "",
  views: 1247,
  connections: 89,
  isPublic: true,
};

export default function CardPreview() {
  const [showQR, setShowQR] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${cardData.name} - Digital Business Card`,
          text: `Check out ${cardData.name}'s digital business card`,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing: ', err);
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">K</span>
                </div>
                <span className="text-xl font-bold text-primary">Kaad</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                {cardData.views} views
              </Button>
              <Button variant="outline" size="sm">
                <Heart className="w-4 h-4 mr-2" />
                {cardData.connections} connections
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Card Preview */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-primary to-secondary text-white">
                <CardHeader className="text-center pb-4">
                  <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    {cardData.profileImage ? (
                      <img src={cardData.profileImage} alt="Profile" className="w-24 h-24 rounded-full object-cover" />
                    ) : (
                      <span className="text-3xl font-bold">
                        {cardData.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl font-bold">{cardData.name}</h1>
                  <p className="text-white/80 text-lg">{cardData.title}</p>
                  <Badge className="bg-accent text-primary mt-2 text-sm">
                    {cardData.company}
                  </Badge>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {cardData.bio && (
                    <div className="text-center">
                      <p className="text-white/90 text-sm leading-relaxed">{cardData.bio}</p>
                    </div>
                  )}
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-white/90">
                      <Mail className="w-5 h-5" />
                      <span>{cardData.email}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-white/90">
                      <Phone className="w-5 h-5" />
                      <span>{cardData.phone}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-white/90">
                      <MapPin className="w-5 h-5" />
                      <span>{cardData.location}</span>
                    </div>
                    {cardData.website && (
                      <div className="flex items-center space-x-3 text-white/90">
                        <Globe className="w-5 h-5" />
                        <a href={cardData.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {cardData.website}
                        </a>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex justify-center space-x-4 pt-4">
                    {cardData.linkedin && (
                      <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                        <Linkedin className="w-6 h-6" />
                      </Button>
                    )}
                    {cardData.twitter && (
                      <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                        <Twitter className="w-6 h-6" />
                      </Button>
                    )}
                    {cardData.github && (
                      <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                        <Github className="w-6 h-6" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Actions Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Share Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Share This Card</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" onClick={handleShare}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Card
                  </Button>
                  
                  <Button variant="outline" className="w-full" onClick={handleCopyLink}>
                    <Copy className="w-4 h-4 mr-2" />
                    {copied ? "Copied!" : "Copy Link"}
                  </Button>
                  
                  <Button variant="outline" className="w-full" onClick={() => setShowQR(!showQR)}>
                    <QrCode className="w-4 h-4 mr-2" />
                    {showQR ? "Hide QR Code" : "Show QR Code"}
                  </Button>
                  
                  <Button variant="outline" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Download Card
                  </Button>
                </CardContent>
              </Card>

              {/* QR Code */}
              {showQR && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">QR Code</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="w-48 h-48 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <div className="w-40 h-40 bg-black rounded-lg flex items-center justify-center">
                        <QrCode className="w-32 h-32 text-white" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Scan this QR code to view the card
                    </p>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download QR
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Connect Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Connect</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                  
                  <Button variant="outline" className="w-full">
                    <Heart className="w-4 h-4 mr-2" />
                    Connect
                  </Button>
                  
                  <Button variant="outline" className="w-full">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Full Profile
                  </Button>
                </CardContent>
              </Card>

              {/* Card Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Card Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Views</span>
                      <span className="font-semibold">{cardData.views.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Connections</span>
                      <span className="font-semibold">{cardData.connections}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Status</span>
                      <Badge variant={cardData.isPublic ? "default" : "secondary"}>
                        {cardData.isPublic ? "Public" : "Private"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Contact
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Contact
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <MapPin className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
