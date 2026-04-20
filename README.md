# Locations & Cities Interview Problem

## Problem Statement

Build a React application that displays a list of locations (states). Users can click on a location to expand and view cities within that location. Both locations and cities have checkboxes for selection.

---

## Part 1: Display Locations

### API Available
- `getLocations()` - Returns array of locations
  ```javascript
  { id: 1, name: "California" }
  ```

### Requirements
1. Fetch locations when component mounts
2. Display as a vertical list
3. Each location shows:
   - Checkbox (left)
   - Location name
   - Expand/collapse icon (right)
4. Show loading spinner while fetching
5. Handle errors if fetch fails

---

## Part 2: Expand to Show Cities

### API Available
- `getCities(locationId)` - Returns array of cities for that location
  ```javascript
  { id: 101, name: "Los Angeles", location_id: 1 }
  ```

### Requirements
1. Make location rows clickable to expand/collapse
2. First click → Fetch and display cities (indented/nested)
3. Second click → Collapse (hide cities)
4. Third click → Show cached cities (don't re-fetch)
5. Each city shows:
   - Checkbox (left)
   - City name
6. Show loading spinner while fetching cities
7. Handle errors for individual location fetches

---

## Part 3: Checkbox Selection

### Requirements
1. Clicking location checkbox selects/deselects that location
2. Clicking city checkbox selects/deselects that city
3. Checkboxes should not trigger expand/collapse
4. Track selected locations and cities in state
5. (Optional) When location is selected, auto-select all its cities
6. (Optional) When all cities are selected, auto-select location

---

## Common Follow-Ups

### Select All / Deselect All
- Add buttons at the top to select/deselect everything
- Update all checkboxes accordingly

### Show Selected Count
- Display "X locations, Y cities selected"
- Update in real-time as selections change

### Search/Filter
- Add search input to filter locations by name
- Show matching locations and their cities

### Disable/Enable States
- Add a toggle to disable certain locations
- Disabled locations are grayed out and can't be selected
- Their cities also become disabled

### Nested Expansion
- Allow multiple locations to be expanded simultaneously
- Or: Only allow one location expanded at a time (accordion)

### Submit Selected
- Add a "Submit" button
- Log or display all selected location IDs and city IDs
- Clear selections after submit