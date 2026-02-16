// Pakistan Logistics Data
const logisticsData = {
    // Major cities and ports in Pakistan
    locations: {
        'Karachi': { lat: 24.8607, lng: 67.0011, type: 'city', province: 'Sindh' },
        'Karachi Port': { lat: 24.8445, lng: 66.9756, type: 'port', province: 'Sindh' },
        'Port Qasim': { lat: 24.7822, lng: 67.3524, type: 'port', province: 'Sindh' },
        'Lahore': { lat: 31.5204, lng: 74.3587, type: 'city', province: 'Punjab' },
        'Islamabad': { lat: 33.6844, lng: 73.0479, type: 'city', province: 'Capital' },
        'Rawalpindi': { lat: 33.5651, lng: 73.0169, type: 'city', province: 'Punjab' },
        'Faisalabad': { lat: 31.4504, lng: 73.1350, type: 'city', province: 'Punjab' },
        'Multan': { lat: 30.1575, lng: 71.5249, type: 'city', province: 'Punjab' },
        'Peshawar': { lat: 34.0151, lng: 71.5249, type: 'city', province: 'KPK' },
        'Quetta': { lat: 30.1798, lng: 66.9750, type: 'city', province: 'Balochistan' },
        'Gwadar Port': { lat: 25.1264, lng: 62.3278, type: 'port', province: 'Balochistan' },
        'Sialkot': { lat: 32.4945, lng: 74.5229, type: 'city', province: 'Punjab' },
        'Gujranwala': { lat: 32.1617, lng: 74.1883, type: 'city', province: 'Punjab' },
        'Hyderabad': { lat: 25.3960, lng: 68.3578, type: 'city', province: 'Sindh' }
    },

    // Major highways and routes
    highways: {
        'M1': { name: 'Motorway M-1 (Islamabad-Peshawar)', distance: 155 },
        'M2': { name: 'Motorway M-2 (Islamabad-Lahore)', distance: 367 },
        'M3': { name: 'Motorway M-3 (Lahore-Abdul Hakeem)', distance: 230 },
        'M4': { name: 'Motorway M-4 (Faisalabad-Multan)', distance: 233 },
        'M5': { name: 'Motorway M-5 (Multan-Sukkur)', distance: 392 },
        'M9': { name: 'Motorway M-9 (Karachi-Hyderabad)', distance: 136 },
        'N5': { name: 'National Highway N-5 (Grand Trunk Road)', distance: 1819 },
        'N25': { name: 'National Highway N-25 (Karachi-Quetta)', distance: 863 },
        'KKH': { name: 'Karakoram Highway', distance: 1300 }
    },

    // Warehouse facilities
    warehouses: [
        {
            id: 'WH001',
            name: 'Metro Logistics Hub',
            location: 'Karachi',
            area: 'Port Area, SITE',
            capacity: '50,000 sq ft',
            monthlyRate: '₨850,000',
            features: ['Climate Controlled', 'Bonded Warehouse', '24/7 Security', 'Loading Bays', 'Fire Safety'],
            rating: 4.8,
            reviews: 234,
            contact: '+92-21-3456-7890',
            verified: true,
            type: 'bonded'
        },
        {
            id: 'WH002',
            name: 'Prime Storage Facilities',
            location: 'Karachi',
            area: 'Bin Qasim',
            capacity: '75,000 sq ft',
            monthlyRate: '₨1,200,000',
            features: ['Cold Storage', 'Bonded Warehouse', 'Customs Clearance', 'Container Storage', 'Rail Access'],
            rating: 4.9,
            reviews: 312,
            contact: '+92-21-3567-8901',
            verified: true,
            type: 'cold-storage'
        },
        {
            id: 'WH003',
            name: 'National Warehousing Karachi',
            location: 'Karachi',
            area: 'Landhi Industrial Area',
            capacity: '40,000 sq ft',
            monthlyRate: '₨650,000',
            features: ['Standard Storage', '24/7 Access', 'CCTV Surveillance', 'Pest Control'],
            rating: 4.5,
            reviews: 189,
            contact: '+92-21-3678-9012',
            verified: true,
            type: 'standard'
        },
        {
            id: 'WH004',
            name: 'Lahore Mega Warehouse',
            location: 'Lahore',
            area: 'Sundar Industrial Estate',
            capacity: '60,000 sq ft',
            monthlyRate: '₨950,000',
            features: ['Climate Controlled', 'Bonded Warehouse', 'Racking System', 'Forklift Service', 'Loading Docks'],
            rating: 4.7,
            reviews: 276,
            contact: '+92-42-3789-0123',
            verified: true,
            type: 'bonded'
        },
        {
            id: 'WH005',
            name: 'Islamabad Distribution Center',
            location: 'Islamabad',
            area: 'I-9 Industrial Area',
            capacity: '35,000 sq ft',
            monthlyRate: '₨720,000',
            features: ['Standard Storage', 'Security Guards', 'Parking Space', 'Office Space'],
            rating: 4.6,
            reviews: 145,
            contact: '+92-51-4890-1234',
            verified: true,
            type: 'standard'
        },
        {
            id: 'WH006',
            name: 'Faisalabad Textile Warehouse',
            location: 'Faisalabad',
            area: 'Jaranwala Road',
            capacity: '45,000 sq ft',
            monthlyRate: '₨580,000',
            features: ['Textile Specialized', 'Humidity Control', 'Wide Access', 'Loading Facility'],
            rating: 4.4,
            reviews: 98,
            contact: '+92-41-5901-2345',
            verified: true,
            type: 'specialized'
        },
        {
            id: 'WH007',
            name: 'Multan Central Storage',
            location: 'Multan',
            area: 'Bosan Road Industrial',
            capacity: '30,000 sq ft',
            monthlyRate: '₨480,000',
            features: ['Standard Storage', 'Security', 'Good Access', 'Affordable Rates'],
            rating: 4.3,
            reviews: 87,
            contact: '+92-61-6012-3456',
            verified: true,
            type: 'standard'
        },
        {
            id: 'WH008',
            name: 'Gwadar Port Warehouse',
            location: 'Gwadar Port',
            area: 'Free Zone Area',
            capacity: '80,000 sq ft',
            monthlyRate: '₨1,400,000',
            features: ['Bonded Warehouse', 'Port Access', 'Customs Facility', 'Container Handling', 'Modern Infrastructure'],
            rating: 4.9,
            reviews: 156,
            contact: '+92-86-7123-4567',
            verified: true,
            type: 'bonded'
        },
        {
            id: 'WH009',
            name: 'Port Qasim Storage Solutions',
            location: 'Port Qasim',
            area: 'Port Area',
            capacity: '65,000 sq ft',
            monthlyRate: '₨1,100,000',
            features: ['Bonded Warehouse', 'Crane Service', 'Direct Port Access', 'Customs Clearance', '24/7 Operations'],
            rating: 4.8,
            reviews: 203,
            contact: '+92-21-4234-5678',
            verified: true,
            type: 'bonded'
        },
        {
            id: 'WH010',
            name: 'Peshawar Distribution Hub',
            location: 'Peshawar',
            area: 'Hayatabad Industrial',
            capacity: '38,000 sq ft',
            monthlyRate: '₨620,000',
            features: ['Standard Storage', 'Afghan Transit', 'Security', 'Loading Bays'],
            rating: 4.5,
            reviews: 121,
            contact: '+92-91-5345-6789',
            verified: true,
            type: 'standard'
        }
    ],

    // Shipping providers and rates
    shippingProviders: [
        {
            id: 'SP001',
            name: 'TCS Cargo Services',
            type: 'Express',
            baseRate: 3.2,
            deliveryDays: { min: 1, max: 3 },
            rating: 4.7,
            reviews: 1245,
            features: ['Express Delivery', 'Real-time Tracking', 'Insurance Available', 'Door-to-Door'],
            coverage: 'Nationwide',
            verified: true,
            contact: '+92-21-111-123-456'
        },
        {
            id: 'SP002',
            name: 'Leopards Courier',
            type: 'Express',
            baseRate: 3.5,
            deliveryDays: { min: 1, max: 2 },
            rating: 4.8,
            reviews: 2134,
            features: ['Same-Day Available', 'Live Tracking', 'Insurance', 'Cash on Delivery'],
            coverage: 'Nationwide',
            verified: true,
            contact: '+92-21-111-697-000'
        },
        {
            id: 'SP003',
            name: 'M&P Express Logistics',
            type: 'Express',
            baseRate: 3.8,
            deliveryDays: { min: 1, max: 2 },
            rating: 4.6,
            reviews: 987,
            features: ['Express Service', 'Tracking', 'Insurance', 'Bulk Handling'],
            coverage: 'Nationwide',
            verified: true,
            contact: '+92-42-111-123-677'
        },
        {
            id: 'SP004',
            name: 'Pakistan Post Parcel',
            type: 'Economy',
            baseRate: 3.0,
            deliveryDays: { min: 3, max: 7 },
            rating: 4.2,
            reviews: 3456,
            features: ['Economical', 'Wide Coverage', 'Government Backed', 'Reliable'],
            coverage: 'Nationwide',
            verified: true,
            contact: '+92-51-111-111-173'
        },
        {
            id: 'SP005',
            name: 'Call Courier Services',
            type: 'Standard',
            baseRate: 3.3,
            deliveryDays: { min: 2, max: 4 },
            rating: 4.5,
            reviews: 876,
            features: ['Affordable', 'Tracking Available', 'Major Cities', 'Reliable Service'],
            coverage: 'Major Cities',
            verified: true,
            contact: '+92-21-111-225-5111'
        },
        {
            id: 'SP006',
            name: 'Swyft Logistics',
            type: 'Express',
            baseRate: 4.0,
            deliveryDays: { min: 1, max: 2 },
            rating: 4.9,
            reviews: 1567,
            features: ['Premium Service', 'Same-Day Option', 'Advanced Tracking', 'White Glove Service'],
            coverage: 'Major Cities',
            verified: true,
            contact: '+92-21-111-79-9383'
        },
        {
            id: 'SP007',
            name: 'Blue Ex Courier',
            type: 'Standard',
            baseRate: 3.4,
            deliveryDays: { min: 2, max: 4 },
            rating: 4.4,
            reviews: 1098,
            features: ['Reliable', 'Tracking', 'Insurance Available', 'COD Service'],
            coverage: 'Nationwide',
            verified: true,
            contact: '+92-42-111-254-333'
        },
        {
            id: 'SP008',
            name: 'Trax Logistics',
            type: 'Express',
            baseRate: 3.6,
            deliveryDays: { min: 1, max: 3 },
            rating: 4.7,
            reviews: 1432,
            features: ['Fast Delivery', 'Real-time Updates', 'Insurance', 'Bulk Discounts'],
            coverage: 'Nationwide',
            verified: true,
            contact: '+92-21-111-872-987'
        },
        {
            id: 'SP009',
            name: 'Forrun Logistics',
            type: 'Economy',
            baseRate: 3.1,
            deliveryDays: { min: 3, max: 5 },
            rating: 4.3,
            reviews: 654,
            features: ['Cost Effective', 'Bulk Cargo', 'Tracking', 'Warehousing Integration'],
            coverage: 'Major Routes',
            verified: true,
            contact: '+92-51-111-367-786'
        },
        {
            id: 'SP010',
            name: 'Sonic Logistics',
            type: 'Standard',
            baseRate: 3.5,
            deliveryDays: { min: 2, max: 4 },
            rating: 4.5,
            reviews: 789,
            features: ['Good Service', 'Tracking', 'Competitive Rates', 'Reliable'],
            coverage: 'Nationwide',
            verified: true,
            contact: '+92-42-111-766-427'
        }
    ],

    // Route information between major cities
    routes: {
        'Karachi-Lahore': {
            distance: 1210,
            primaryRoute: ['Karachi', 'Hyderabad', 'Sukkur', 'Multan', 'Lahore'],
            highway: 'N5 (Grand Trunk Road)',
            alternativeRoutes: [
                {
                    name: 'Via Motorway',
                    cities: ['Karachi', 'Hyderabad', 'Sukkur', 'Multan', 'Abdul Hakeem', 'Lahore'],
                    highway: 'M9, M5, M3',
                    distance: 1185,
                    tollCost: '₨2,500'
                }
            ],
            estimatedTime: '18-20 hours'
        },
        'Karachi-Islamabad': {
            distance: 1405,
            primaryRoute: ['Karachi', 'Hyderabad', 'Sukkur', 'Multan', 'Lahore', 'Islamabad'],
            highway: 'N5 + M2',
            alternativeRoutes: [
                {
                    name: 'Via Motorway',
                    cities: ['Karachi', 'Hyderabad', 'Sukkur', 'Multan', 'Lahore', 'Islamabad'],
                    highway: 'M9, M5, M3, M2',
                    distance: 1380,
                    tollCost: '₨3,200'
                }
            ],
            estimatedTime: '20-22 hours'
        },
        'Lahore-Islamabad': {
            distance: 380,
            primaryRoute: ['Lahore', 'Gujranwala', 'Islamabad'],
            highway: 'M2 (Motorway)',
            alternativeRoutes: [
                {
                    name: 'Via GT Road',
                    cities: ['Lahore', 'Gujranwala', 'Rawalpindi', 'Islamabad'],
                    highway: 'N5',
                    distance: 395,
                    tollCost: '₨0'
                }
            ],
            estimatedTime: '4-5 hours'
        },
        'Karachi-Faisalabad': {
            distance: 1015,
            primaryRoute: ['Karachi', 'Hyderabad', 'Sukkur', 'Multan', 'Faisalabad'],
            highway: 'N5 + M4',
            alternativeRoutes: [],
            estimatedTime: '15-17 hours'
        },
        'Karachi-Multan': {
            distance: 885,
            primaryRoute: ['Karachi', 'Hyderabad', 'Sukkur', 'Multan'],
            highway: 'N5 + M5',
            alternativeRoutes: [],
            estimatedTime: '13-15 hours'
        },
        'Karachi-Quetta': {
            distance: 863,
            primaryRoute: ['Karachi', 'Hub', 'Khuzdar', 'Kalat', 'Quetta'],
            highway: 'N25',
            alternativeRoutes: [],
            estimatedTime: '14-16 hours'
        },
        'Islamabad-Peshawar': {
            distance: 179,
            primaryRoute: ['Islamabad', 'Nowshera', 'Peshawar'],
            highway: 'M1 (Motorway)',
            alternativeRoutes: [
                {
                    name: 'Via GT Road',
                    cities: ['Islamabad', 'Rawalpindi', 'Attock', 'Peshawar'],
                    highway: 'N5',
                    distance: 189,
                    tollCost: '₨0'
                }
            ],
            estimatedTime: '2-3 hours'
        },
        'Port Qasim-Lahore': {
            distance: 1220,
            primaryRoute: ['Port Qasim', 'Karachi', 'Hyderabad', 'Sukkur', 'Multan', 'Lahore'],
            highway: 'N5',
            alternativeRoutes: [],
            estimatedTime: '18-20 hours'
        },
        'Gwadar Port-Karachi': {
            distance: 653,
            primaryRoute: ['Gwadar Port', 'Turbat', 'Panjgur', 'Hub', 'Karachi'],
            highway: 'M8 (Makran Coastal Highway)',
            alternativeRoutes: [],
            estimatedTime: '10-12 hours'
        },
        'Sialkot-Karachi': {
            distance: 1320,
            primaryRoute: ['Sialkot', 'Gujranwala', 'Lahore', 'Multan', 'Sukkur', 'Hyderabad', 'Karachi'],
            highway: 'M2, M3, M5, M9',
            alternativeRoutes: [],
            estimatedTime: '19-21 hours'
        }
    }
};

// Helper functions
const dataHelpers = {
    // Calculate distance between two cities
    calculateDistance(origin, destination) {
        const routeKey1 = `${origin}-${destination}`;
        const routeKey2 = `${destination}-${origin}`;
        
        if (logisticsData.routes[routeKey1]) {
            return logisticsData.routes[routeKey1].distance;
        } else if (logisticsData.routes[routeKey2]) {
            return logisticsData.routes[routeKey2].distance;
        }
        
        // Fallback: calculate approximate distance using coordinates
        const loc1 = logisticsData.locations[origin];
        const loc2 = logisticsData.locations[destination];
        
        if (loc1 && loc2) {
            const R = 6371; // Earth's radius in km
            const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
            const dLon = (loc2.lng - loc1.lng) * Math.PI / 180;
            const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                     Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) *
                     Math.sin(dLon/2) * Math.sin(dLon/2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
            return Math.round(R * c);
        }
        
        return 500; // Default fallback
    },

    // Get warehouses near a location
    getWarehousesNear(location) {
        // Get exact matches first
        const exactMatches = logisticsData.warehouses.filter(wh => 
            wh.location === location
        );
        
        if (exactMatches.length >= 3) {
            return exactMatches.slice(0, 5);
        }
        
        // If not enough exact matches, include nearby locations
        const allWarehouses = [...exactMatches];
        const remainingWarehouses = logisticsData.warehouses.filter(wh => 
            wh.location !== location
        );
        
        // Add up to 5 warehouses total
        return [...allWarehouses, ...remainingWarehouses].slice(0, 5);
    },

    // Calculate shipping cost based on weight and rate
    calculateShippingCost(weight, baseRate, distance) {
        const baseCost = weight * baseRate;
        const distanceFactor = distance > 1000 ? 1.2 : distance > 500 ? 1.1 : 1.0;
        return (baseCost * distanceFactor).toFixed(2);
    },

    // Get route information
    getRouteInfo(origin, destination) {
        const routeKey1 = `${origin}-${destination}`;
        const routeKey2 = `${destination}-${origin}`;
        
        if (logisticsData.routes[routeKey1]) {
            return logisticsData.routes[routeKey1];
        } else if (logisticsData.routes[routeKey2]) {
            // Reverse the route
            const route = logisticsData.routes[routeKey2];
            return {
                ...route,
                primaryRoute: [...route.primaryRoute].reverse()
            };
        }
        
        // Generate basic route info if not found
        return {
            distance: this.calculateDistance(origin, destination),
            primaryRoute: [origin, destination],
            highway: 'Various Roads',
            alternativeRoutes: [],
            estimatedTime: 'Varies'
        };
    },

    // Calculate efficiency score for a route
    calculateEfficiencyScore(distance, deliveryDays, rate) {
        // Lower is better: combines distance, time, and cost
        const timeScore = 10 - (deliveryDays.max * 1.5);
        const costScore = 10 - (rate * 1.5);
        const distanceScore = distance > 1000 ? 6 : distance > 500 ? 8 : 10;
        
        const total = (timeScore + costScore + distanceScore) / 3;
        return Math.max(1, Math.min(10, total)).toFixed(1);
    },

    // Generate star rating HTML
    getStarRating(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }
};
