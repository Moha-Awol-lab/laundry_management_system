# Ayermeda | Premium Laundry Management System 🧼✨

Ayermeda is a modern, full-stack laundry service platform designed to provide a "Pristine" user experience. It bridges the gap between customers, drivers, and laundry facilities with a highly interactive and aesthetically pleasing interface.

## 🌟 Key Features

- **Premium UI/UX**: Built with a sleek glassmorphic design system, smooth Framer Motion animations, and a responsive layout.
- **Interactive Map Integration**: Powered by Leaflet.js for real-time geolocation, interactive address selection, and routing for drivers.
- **Role-Based Access Control**:
  - **Customer**: Book services, track orders, and manage profiles.
  - **Driver**: Manage deliveries and view optimized routes.
  - **Admin**: Complete dashboard for managing orders, users, and services.
- **Multi-language Support**: Integrated internationalization ([locale]) for a global reach.
- **Order Tracking**: Real-time status updates from "Pending" to "Delivered".

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: TailwindCSS & Vanilla CSS
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Maps**: [Leaflet](https://leafletjs.com/) & React-Leaflet

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **ORM**: [Prisma](https://www.prisma.io/)
- **Database**: SQLite (Development)
- **Authentication**: JWT (JSON Web Tokens) & Bcrypt for password hashing

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/laundry-management-system.git
   cd laundry-management-system
