"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Navigation } from "@/components/navigation";
import { 
  Search, 
  Filter, 
  MapPin, 
  Building, 
  Users, 
  Mail,
  Phone,
  Linkedin,
  Twitter,
  Instagram,
  Globe,
  Github,
  UserPlus,
  Eye,
  Share2,
  ChevronDown,
  X
} from "lucide-react";
import Link from "next/link";

const sampleProfessionals = [
  {
    id: 1,
    name: "Alex Chen",
    title: "Senior Software Engineer",
    company: "TechCorp",
    location: "San Francisco, CA",
    industry: "Technology",
    skills: ["React", "Node.js", "AWS"],
    email: "alex.chen@techcorp.com",
    phone: "+1 (555) 123-4567",
    linkedin: "https://linkedin.com/in/alexchen",
    twitter: "https://twitter.com/alexchen",
    github: "https://github.com/alexchen",
    profileImage: "",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    title: "Product Manager",
    company: "InnovateLab",
    location: "New York, NY",
    industry: "Product",
    skills: ["Strategy", "Analytics", "Leadership"],
    email: "sarah.j@innovatelab.com",
    phone: "+1 (555) 987-6543",
    linkedin: "https://linkedin.com/in/sarahjohnson",
    website: "https://sarahjohnson.com",
    profileImage: "",
  },
  {
    id: 3,
    name: "Michael Rodriguez",
    title: "UX Designer",
    company: "DesignStudio",
    location: "Austin, TX",
    industry: "Design",
    skills: ["Figma", "User Research", "Prototyping"],
    email: "michael@designstudio.com",
    phone: "+1 (555) 456-7890",
    linkedin: "https://linkedin.com/in/michaelrodriguez",
    instagram: "https://instagram.com/michaeldesigns",
    profileImage: "",
  },
  {
    id: 4,
    name: "Emily Davis",
    title: "Marketing Director",
    company: "GrowthCo",
    location: "Seattle, WA",
    industry: "Marketing",
    skills: ["Digital Marketing", "Brand Strategy", "Analytics"],
    email: "emily@growthco.com",
    phone: "+1 (555) 321-0987",
    linkedin: "https://linkedin.com/in/emilydavis",
    twitter: "https://twitter.com/emilydavis",
    profileImage: "",
  },
  {
    id: 5,
    name: "David Kim",
    title: "Data Scientist",
    company: "DataFlow",
    location: "Boston, MA",
    industry: "Data Science",
    skills: ["Python", "Machine Learning", "SQL"],
    email: "david.kim@dataflow.com",
    phone: "+1 (555) 654-3210",
    linkedin: "https://linkedin.com/in/davidkim",
    github: "https://github.com/davidkim",
    profileImage: "",
  },
  {
    id: 6,
    name: "Lisa Wang",
    title: "Business Analyst",
    company: "FinancePro",
    location: "Chicago, IL",
    industry: "Finance",
    skills: ["Excel", "SQL", "Business Intelligence"],
    email: "lisa.wang@financepro.com",
    phone: "+1 (555) 789-0123",
    linkedin: "https://linkedin.com/in/lisawang",
    profileImage: "",
  },
];

const industries = ["All", "Technology", "Design", "Marketing", "Finance", "Product", "Data Science"];
const locations = ["All", "San Francisco, CA", "New York, NY", "Austin, TX", "Seattle, WA", "Boston, MA", "Chicago, IL"];

export default function NetworkPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProfessionals = sampleProfessionals.filter(professional => {
    const matchesSearch = professional.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         professional.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         professional.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = selectedIndustry === "All" || professional.industry === selectedIndustry;
    const matchesLocation = selectedLocation === "All" || professional.location === selectedLocation;
    
    return matchesSearch && matchesIndustry && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage="network" />
      
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Professional Network</h1>
          <p className="text-muted-foreground">Discover and connect with professionals in your industry</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by name, title, or company..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2 mt-4">
            <Badge
              variant={selectedIndustry === "All" ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedIndustry("All")}
            >
              All Industries
            </Badge>
            {industries.slice(1).map((industry) => (
              <Badge
                key={industry}
                variant={selectedIndustry === industry ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => setSelectedIndustry(industry)}
              >
                {industry}
              </Badge>
            ))}
          </div>

          {/* Location Filters */}
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge
              variant={selectedLocation === "All" ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setSelectedLocation("All")}
            >
              All Locations
            </Badge>
            {locations.slice(1).map((location) => (
              <Badge
                key={location}
                variant={selectedLocation === location ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => setSelectedLocation(location)}
              >
                {location}
              </Badge>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredProfessionals.length} of {sampleProfessionals.length} professionals
          </p>
        </div>

        {/* Professionals Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProfessionals.map((professional) => (
            <Card key={professional.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {professional.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold">{professional.name}</h3>
                      <p className="text-sm text-muted-foreground">{professional.title}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Building className="w-4 h-4" />
                    <span>{professional.company}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{professional.location}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {professional.skills.slice(0, 3).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {professional.skills.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{professional.skills.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex justify-center space-x-2">
                  {professional.linkedin && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                  )}
                  {professional.twitter && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Twitter className="w-4 h-4" />
                    </Button>
                  )}
                  {professional.github && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Github className="w-4 h-4" />
                    </Button>
                  )}
                  {professional.website && (
                    <Button size="icon" variant="outline" className="w-8 h-8">
                      <Globe className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="w-4 h-4 mr-2" />
                    View Card
                  </Button>
                  <Button size="sm" className="flex-1">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Connect
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredProfessionals.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted/20 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No professionals found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or filters
            </p>
            <Button variant="outline" onClick={() => {
              setSearchTerm("");
              setSelectedIndustry("All");
              setSelectedLocation("All");
            }}>
              Clear Filters
            </Button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
