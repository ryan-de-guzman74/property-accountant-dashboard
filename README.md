# Property Accountant Dashboard

A modern, responsive dashboard replication of "The Property Accountant" platform built with Next.js, TypeScript, and Tailwind CSS.

## Features

### 🏠 Property Investor Dashboard
- **Financial Overview**: Net Income (YTD), Market Value, Net Equity tracking
- **Loan Management**: Current loan balance, interest rates, and available redraw
- **Task Management**: Pending tasks like bank connections and rent summaries
- **Transaction History**: Recent transactions with categorization
- **Document Management**: File uploads and organization

### 🎨 Design Features
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with proper spacing and typography
- **Interactive Elements**: Hover effects, buttons, and navigation
- **Color Scheme**: Blue primary colors with yellow accent buttons
- **Icons**: Lucide React icons for consistent visual language

### 🔧 Technical Stack
- **Frontend**: Next.js 15 with App Router
- **Styling**: Tailwind CSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **TypeScript**: Full type safety
- **Responsive**: Mobile-first design approach

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd property-accountant-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main dashboard page
```

## Components

### Header
- Logo with "the PROPERTY Accountant" branding
- Unique ID display with copy functionality
- User profile with avatar and role
- Action buttons for adding properties and income/expenses

### Sidebar Navigation
- Dashboard (active)
- Property management
- Bank connections
- Reports
- Transactions
- Audit checks
- Documents
- Subscription
- Trusted advisors
- Depreciation
- Support tickets

### Dashboard Cards
- **Financial Summary**: 4 cards showing key financial metrics
- **Loan Details**: Blue card with current loan balance
- **Interest Cards**: Overall, fixed, and variable interest rates
- **Available Redraw**: Current redraw amount

### Pending Tasks
- Connect Bank task with location and action button
- Rent Summary task with email functionality

### Recent Transactions
- List of recent financial transactions
- Transaction details with amounts and dates
- Location information for each transaction

## Styling

The project uses Tailwind CSS with a custom color palette:
- **Primary Blue**: #2563eb (blue-600)
- **Accent Yellow**: #facc15 (yellow-400)
- **Background**: #f9fafb (gray-50)
- **Text**: #111827 (gray-900)

## Responsive Design

- **Mobile**: Collapsible sidebar, stacked layout, condensed header
- **Tablet**: Optimized spacing and layout
- **Desktop**: Full sidebar, expanded header, optimal spacing

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality

- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for consistent styling
- Responsive design principles

## Future Enhancements

- Backend API integration
- Real-time data updates
- User authentication
- Bank API connections
- Document upload functionality
- Report generation
- Mobile app version

## License

This project is created as a replication for demonstration purposes.

## Contact

For questions or support, please contact the development team.