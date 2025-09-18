# Performant Table - Naruto Characters Dashboard

A React-based data visualization dashboard for managing and exploring Naruto character data with advanced filtering, sorting, and selection capabilities.

## 🌐 Live Demo

**[View Live Application](https://elaborate-jelly-6538d1.netlify.app/)**

Experience the full functionality of the Performant Table dashboard with real Naruto character data.

## 🚀 Project Overview

This application displays a comprehensive table of Naruto characters with their attributes including name, location, health status, and power level. The interface provides powerful filtering and sorting tools to help users explore and analyze the character data efficiently.

## ✨ Key Features

### 📊 Data Display

- **Interactive Table**: Displays Naruto character data in a clean, scrollable table format
- **Sticky Headers**: Table headers remain visible while scrolling through data
- **Responsive Design**: Adapts to different screen sizes with proper styling

### 🔍 Advanced Search & Filtering

- **Text Search**: Search characters by name or location
- **Search Mode Toggle**: Radio buttons to switch between searching by "Name" or "Location"
- **Health Status Filter**: Multi-select filter using a popover interface to filter by:
  - Healthy
  - Injured
  - Critical
- **Real-time Filtering**: All filters update the table instantly without page reload

### 📈 Sorting Capabilities

- **Power Level Sorting**: Click the sort button (▼) next to the Power column to cycle through:
  - No sorting (NONE)
  - Ascending order (ASC) - lowest to highest power
  - Descending order (DESC) - highest to lowest power

### ✅ Selection Management

- **Multi-select**: Checkboxes for each character row allow multiple selections
- **Selection Tracking**: Selected characters are tracked and can be submitted
- **Submit Functionality**: Submit button logs selected character IDs to console

### 🔄 Filter Management

- **Reset All Filters**: One-click button to clear all active filters and selections
- **Smart Reset Visibility**: Reset button only appears when filters are active
- **State Persistence**: Filter states are maintained during user interaction

### 🎨 User Interface

- **Modern Design**: Clean, professional interface with proper spacing and typography
- **Loading States**: Spinner animation while data is being fetched
- **Empty States**: "No Records found" message when filters return no results
- **Visual Feedback**: Clear visual indicators for active filters and selections

## 🏗️ Technical Architecture

### Frontend Framework

- **React 19.1.1** with TypeScript for type safety
- **Functional Components** with React Hooks for state management
- **CSS Modules** for component styling

### Key Dependencies

- `@radix-ui/react-popover`: Accessible popover component for health filter
- `lodash`: Utility functions (isEqual for deep object comparison)
- `react-spinners`: Loading spinner components
- `spinners-react`: Additional spinner options

### Data Management

- **External API**: Fetches data from `https://project-data-eljz.onrender.com/naruto-characters`
- **Local JSON Server**: Includes `db.json` for local development with `json-server`
- **State Management**: React hooks for managing application state
- **Type Safety**: TypeScript interfaces for data structures

### Performance Optimizations

- **Efficient Filtering**: Combines multiple filter criteria in a single pass
- **Memoized Operations**: Prevents unnecessary re-renders
- **Sticky Headers**: Optimized scrolling experience
- **Lazy Loading**: Data fetched on component mount

## 🗂️ Data Structure

Each character record contains:

- `id`: Unique identifier
- `name`: Character name
- `location`: Village/location (Konoha, Suna, Kiri, Iwa, Kumo)
- `health`: Health status (Healthy, Injured, Critical)
- `power`: Numerical power level (0-10000)

## 🎯 Use Cases

1. **Character Research**: Find specific characters by name or location
2. **Power Analysis**: Sort characters by power level to identify strongest/weakest
3. **Health Monitoring**: Filter characters by health status for mission planning
4. **Batch Operations**: Select multiple characters for group actions
5. **Data Exploration**: Combine filters to discover patterns in character data

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Start local JSON server (optional)
npm run server
```

### Available Scripts

- `npm start`: Runs the app in development mode on http://localhost:3000
- `npm test`: Launches the test runner in interactive watch mode
- `npm run build`: Builds the app for production
- `npm run server`: Starts JSON server on port 5000 for local data

## 🧪 Testing

The application includes test setup with:

- `@testing-library/react` for component testing
- `@testing-library/jest-dom` for custom Jest matchers
- `@testing-library/user-event` for user interaction testing

### Test Coverage in App.test.tsx

The main test file covers the following functionality:

#### 🔍 **Search Functionality Test**

- **Test Name**: "renders learn react link"
- **Mock Data**: Uses 11 mock Naruto characters with complete data structure
- **API Mocking**: Mocks the fetch call to simulate API responses

#### **Test Scenarios Covered:**

1. **Component Rendering**:

   - Verifies the search input field renders correctly
   - Checks for search input using `data-testid="searchInputId"`

2. **Data Loading Verification**:

   - Confirms mock characters are displayed after data loads
   - Tests specific characters: Madara (`testId: m8lcyh`) and Itachi (`testId: ztx4vq`)

3. **Search Filter Testing**:
   - **Input Simulation**: Types "Madara" into the search field using `userEvent.type()`
   - **Filter Validation**: Verifies Madara character remains visible after search
   - **Exclusion Testing**: Confirms Itachi character is filtered out when searching for Madara

## 🔧 Development Features

- **Hot Reload**: Automatic page refresh on code changes
- **Error Handling**: Graceful error states and loading indicators
- **TypeScript**: Full type safety and IntelliSense support
- **ESLint**: Code quality and consistency enforcement

## 📱 Browser Support

- Modern browsers with ES6+ support
- Chrome (last version)
- Firefox (last version)
- Safari (last version)

## 🤝 Contributing

This project was bootstrapped with Create React App and follows standard React development practices. Feel free to contribute by submitting issues or pull requests.
