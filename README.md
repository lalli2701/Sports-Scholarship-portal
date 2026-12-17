# Sports Scholarship Portal

A comprehensive React-based web application for managing sports scholarship applications, athlete profiles, and administrative review processes.

## 🏆 Features

### For Students/Athletes
- **Athlete Profile Creation**: Comprehensive profile with personal info, sports experience, and achievements
- **Performance Data Upload**: Track and upload sports performance metrics and statistics
- **Scholarship Applications**: Browse and apply for available scholarships
- **Application Tracking**: Real-time status updates on scholarship applications
- **Document Management**: Upload and manage supporting documents (resumes, certificates, etc.)

### For Administrators
- **Admin Dashboard**: Comprehensive dashboard for managing applications
- **Student Approval System**: Review and approve/reject student applications
- **Search & Filter**: Advanced search and filtering capabilities
- **Analytics**: Overview of application statistics and trends

### General Features
- **Responsive Design**: Mobile-friendly interface
- **Modern UI**: Clean, professional design with Tailwind CSS
- **Authentication**: Secure login system for students and administrators
- **Real-time Updates**: Live status tracking and notifications

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sports-scholarship-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
sports-scholarship-portal/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Navbar.jsx     # Navigation component
│   │   └── Footer.jsx     # Footer component
│   ├── context/           # React context providers
│   │   └── AuthContext.jsx # Authentication context
│   ├── pages/             # Page components
│   │   ├── Home.jsx       # Landing page
│   │   ├── StudentRegister.jsx # Student registration
│   │   ├── StudentLogin.jsx # Student login
│   │   ├── AdminLogin.jsx # Admin login
│   │   ├── AdminDashboard.jsx # Admin dashboard
│   │   ├── StudentDashboard.jsx # Student dashboard
│   │   ├── Scholarships.jsx # Scholarships listing
│   │   ├── FAQ.jsx        # FAQ page
│   │   └── Contact.jsx    # Contact page
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── README.md             # Project documentation
```

## 🎨 Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Routing**: React Router DOM
- **State Management**: React Context API
- **UI Components**: Custom components with Tailwind CSS

## 🔐 Authentication

The application uses a simple authentication system with React Context:

- **Student Login**: Access to student dashboard and scholarship applications
- **Admin Login**: Access to admin dashboard for application management
- **Registration**: Students can create new accounts with comprehensive profiles

## 📱 Pages Overview

### Public Pages
- **Home** (`/`) - Landing page with features and call-to-action
- **Scholarships** (`/scholarships`) - Browse available scholarships
- **FAQ** (`/faq`) - Frequently asked questions
- **Contact** (`/contact`) - Contact form and information

### Student Pages
- **Register** (`/register`) - Student registration form
- **Login** (`/login`) - Student login
- **Dashboard** (`/student/dashboard`) - Student dashboard with applications and profile

### Admin Pages
- **Admin Login** (`/admin/login`) - Administrator login
- **Admin Dashboard** (`/admin/dashboard`) - Application management dashboard

## 🎯 Key Features Explained

### Athlete Profiles
Students can create comprehensive profiles including:
- Personal information
- Sports experience and achievements
- Academic records
- Supporting documents
- Performance data

### Performance Tracking
Athletes can upload and track:
- Game statistics
- Training sessions
- Competition results
- Personal records
- Progress metrics

### Scholarship Management
- Browse available scholarships
- Filter by sport, amount, and other criteria
- Apply with one-click using profile data
- Track application status

### Admin Dashboard
Administrators can:
- View all applications
- Search and filter students
- Approve or reject applications
- View detailed student profiles
- Export data

## 🛠️ Customization

### Styling
The application uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Component styles in `src/index.css`
- Individual component styling

### Data
Currently uses mock data. To integrate with a backend:
- Replace mock data in components with API calls
- Update authentication context for real authentication
- Add proper error handling and loading states

## 📧 Support

For support or questions:
- Email: support@sportsscholarship.com
- Phone: +1 (555) 123-4567
- Visit the Contact page in the application

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🚀 Deployment

To deploy the application:

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service (Netlify, Vercel, etc.)

3. **Configure environment variables** if needed

---

**Note**: This is a frontend-only application with mock data. For production use, you'll need to integrate with a backend API and database.
