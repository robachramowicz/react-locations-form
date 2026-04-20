// Mock data for locations
const mockLocations = [
  { id: 1, name: "California" },
  { id: 2, name: "Texas" },
  { id: 3, name: "New York" },
  { id: 4, name: "Florida" },
  { id: 5, name: "Washington" },
  { id: 6, name: "Illinois" },
  { id: 7, name: "Colorado" },
  { id: 8, name: "Oregon" }
];

// Mock data for cities - each city has a location_id that references the location
const mockCities = [
  // California cities (location_id: 1)
  { id: 101, name: "Los Angeles", location_id: 1 },
  { id: 102, name: "San Francisco", location_id: 1 },
  { id: 103, name: "San Diego", location_id: 1 },
  { id: 104, name: "Sacramento", location_id: 1 },
  
  // Texas cities (location_id: 2)
  { id: 201, name: "Houston", location_id: 2 },
  { id: 202, name: "Austin", location_id: 2 },
  { id: 203, name: "Dallas", location_id: 2 },
  { id: 204, name: "San Antonio", location_id: 2 },
  
  // New York cities (location_id: 3)
  { id: 301, name: "New York City", location_id: 3 },
  { id: 302, name: "Buffalo", location_id: 3 },
  { id: 303, name: "Rochester", location_id: 3 },
  { id: 304, name: "Albany", location_id: 3 },
  
  // Florida cities (location_id: 4)
  { id: 401, name: "Miami", location_id: 4 },
  { id: 402, name: "Orlando", location_id: 4 },
  { id: 403, name: "Tampa", location_id: 4 },
  { id: 404, name: "Jacksonville", location_id: 4 },
  
  // Washington cities (location_id: 5)
  { id: 501, name: "Seattle", location_id: 5 },
  { id: 502, name: "Spokane", location_id: 5 },
  { id: 503, name: "Tacoma", location_id: 5 },
  { id: 504, name: "Vancouver", location_id: 5 },
  
  // Illinois cities (location_id: 6)
  { id: 601, name: "Chicago", location_id: 6 },
  { id: 602, name: "Aurora", location_id: 6 },
  { id: 603, name: "Naperville", location_id: 6 },
  { id: 604, name: "Rockford", location_id: 6 },
  
  // Colorado cities (location_id: 7)
  { id: 701, name: "Denver", location_id: 7 },
  { id: 702, name: "Colorado Springs", location_id: 7 },
  { id: 703, name: "Aurora", location_id: 7 },
  { id: 704, name: "Boulder", location_id: 7 },
  
  // Oregon cities (location_id: 8)
  { id: 801, name: "Portland", location_id: 8 },
  { id: 802, name: "Eugene", location_id: 8 },
  { id: 803, name: "Salem", location_id: 8 },
  { id: 804, name: "Bend", location_id: 8 }
];

// API function to get all locations
// Returns: Promise<Array<{id: number, name: string}>>
export const getLocations = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockLocations), 400);
  });
};

// API function to get cities for a specific location
// Parameters:
//   - locationId: number (location's id)
// Returns: Promise<Array<{id: number, name: string, location_id: number}>>
export const getCities = (locationId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const cities = mockCities.filter(city => city.location_id === locationId);
      resolve(cities);
    }, 300);
  });
};