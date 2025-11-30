import { api } from './api';

export const stylistService = {
  // Get all stylists
  getAll: () => api.get('/stylists'),
  
  // Search stylists by query and location
  search: (query = '', location = '', filters = {}) => {
    const params = new URLSearchParams();
    
    if (query) params.append('q', query);
    if (location) params.append('location', location);
    
    // Add filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    
    const queryString = params.toString();
    const endpoint = `/stylists/search${queryString ? `?${queryString}` : ''}`;
    
    return api.get(endpoint);
  },
  
  // Get stylist by ID
  getById: (id) => api.get(`/stylists/${id}`),
  
  // Get stylist reviews
  getReviews: (id) => api.get(`/stylists/${id}/reviews`),
  
  // Get stylist availability
  getAvailability: (id) => api.get(`/stylists/${id}/availability`),
  
  // Mock data for development (since we don't have a real /stylists endpoint yet)
  getMockStylists: () => {
    return Promise.resolve({
      success: true,
      data: [
        {
          id: 1,
          name: "Jasmine Williams",
          specialty: "Braids & Protective Styles",
          rating: 4.9,
          reviews: 127,
          price: "$$",
          distance: "2.3 miles",
          location: "Atlanta, GA",
          image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop",
          portfolio: [
            "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=300&h=300&fit=crop"
          ],
          available: ["Today 2pm", "Tomorrow 10am", "Sat 1pm"],
          bio: "Specializing in knotless braids, box braids, and cornrows. 8+ years experience.",
          services: [
            { name: "Knotless Braids", price: "$180", duration: "4-5 hrs" },
            { name: "Box Braids", price: "$150", duration: "3-4 hrs" },
            { name: "Cornrows", price: "$85", duration: "2 hrs" }
          ]
        },
        {
          id: 2,
          name: "Destiny Cole",
          specialty: "Natural Hair & Silk Press",
          rating: 5.0,
          reviews: 89,
          price: "$$$",
          distance: "3.1 miles",
          location: "Atlanta, GA",
          image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
          portfolio: [
            "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=300&h=300&fit=crop"
          ],
          available: ["Today 4pm", "Mon 11am", "Tue 9am"],
          bio: "Licensed cosmetologist. Silk press specialist with heat damage prevention focus.",
          services: [
            { name: "Silk Press", price: "$95", duration: "2 hrs" },
            { name: "Deep Condition Treatment", price: "$45", duration: "1 hr" },
            { name: "Trim & Style", price: "$65", duration: "1.5 hrs" }
          ]
        },
        {
          id: 3,
          name: "Alicia Thompson",
          specialty: "Locs & Twists",
          rating: 4.8,
          reviews: 156,
          price: "$$",
          distance: "1.8 miles",
          location: "Atlanta, GA",
          image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
          portfolio: [
            "https://images.unsplash.com/photo-1595475884562-073c30d45670?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1503185912284-5271ff81b9a8?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&h=300&fit=crop"
          ],
          available: ["Fri 12pm", "Sat 3pm", "Sun 10am"],
          bio: "Loc maintenance, retwists, and starter locs. Gentle hands, healthy hair.",
          services: [
            { name: "Loc Retwist", price: "$75", duration: "2 hrs" },
            { name: "Starter Locs", price: "$200", duration: "5 hrs" },
            { name: "Two Strand Twists", price: "$90", duration: "2.5 hrs" }
          ]
        },
        {
          id: 4,
          name: "Maya Johnson",
          specialty: "Color & Installs",
          rating: 4.9,
          reviews: 203,
          price: "$$$",
          distance: "4.2 miles",
          location: "Atlanta, GA",
          image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
          portfolio: [
            "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1505033575518-a36ea2ef75ae?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=300&h=300&fit=crop"
          ],
          available: ["Today 6pm", "Wed 1pm", "Thu 11am"],
          bio: "Certified colorist. Sew-ins, quick weaves, and custom color. Healthy hair guaranteed.",
          services: [
            { name: "Sew-In Install", price: "$250", duration: "4 hrs" },
            { name: "Color Treatment", price: "$150", duration: "3 hrs" },
            { name: "Quick Weave", price: "$120", duration: "2 hrs" }
          ]
        }
      ]
    });
  }
};