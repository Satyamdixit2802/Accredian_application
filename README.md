# Accredian Enterprise Landing Page Clone

A responsive partial clone of the **Accredian Enterprise** website built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. This project was developed as part of the **Full Stack Developer Intern Assignment**.

🔗 Live Demo

Vercel: https://accredian-application.vercel.app/

## 📂 GitHub Repository

https://github.com/Satyamdixit2802/Accredian_application

---

## 📌 Project Overview

This project recreates the core sections of the Accredian Enterprise landing page while focusing on:

* Clean and reusable component architecture
* Responsive design across mobile and desktop
* Modern UI implementation
* Type-safe development with TypeScript

---

## 🚀 Features

* Responsive Navigation Bar
* Landing Page Sections
* Responsive Footer
* Smooth scrolling navigation
* Reusable UI Components
* Optimized Images using Next.js Image
* TypeScript Support
* Tailwind CSS Styling

---

## 🛠️ Tech Stack

### Frontend

* Next.js (App Router)
* React
* TypeScript
* Tailwind CSS

### Deployment

* Vercel

---

## 📁 Folder Structure

```text
src/
│
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   │
│   ├── section/
│   │   ├── Home.tsx
│   │   ├── Stats.tsx
│   │   ├── Clients.tsx
│   │   ├── AccredianEdge.tsx
│   │   ├── CAT.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── FAQ.tsx
│   │   └── Testimonials.tsx
│   │
│   └── ui/
│       ├── Button.tsx
│       └── Container.tsx
│
├── constants/
│   └── NavLinks.ts
│
├── lib/
│
├── types/
│
└── public/
```

---

## 📄 Navigation Configuration

```ts
export const NavLinks = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "Stats",
    href: "#stats",
  },
  {
    label: "Clients",
    href: "#clients",
  },
  {
    label: "Accredian Edge",
    href: "#accredian",
  },
  {
    label: "CAT",
    href: "#cat",
  },
  {
    label: "How It Works",
    href: "#howItWorks",
  },
  {
    label: "FAQs",
    href: "#faq",
  },
  {
    label: "Testimonials",
    href: "#testimonials",
  },
];
```

Each navigation item scrolls smoothly to its corresponding landing page section using section IDs.

---

## ⚙️ Setup Instructions

### Clone the Repository

```bash
git clone https://github.com/Satyamdixit2802/Accredian_application
```

### Navigate to the Project

```bash
cd Accredian_application
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Visit:

```text
http://localhost:3000
```

---

## 💡 Approach Taken

The project follows a component-based architecture to ensure scalability and maintainability.

### Development Process

* Initialized the project using Next.js App Router with TypeScript.
* Organized the application into reusable layout, section, and UI components.
* Built a fully responsive landing page using Tailwind CSS.
* Implemented smooth scrolling navigation using section IDs.
* Optimized images using the Next.js Image component.
* Focused on clean, readable, and maintainable code.

---

## 🤖 AI Usage

AI tools were used throughout the development process as coding assistants.

### AI Assisted With

* Project planning and folder structure
* Component architecture
* TypeScript guidance
* Tailwind CSS best practices
* Responsive design suggestions
* Debugging and code reviews
* README documentation

### Manual Work

* Implemented all React components
* Customized the UI to closely match the reference website
* Built responsive layouts
* Organized the project structure
* Tested and refined the final implementation
*get help to rebuild some of components

---

## 📱 Responsiveness

The application is optimized for:

* 📱 Mobile
* 💻 Tablet
* 🖥️ Desktop

---

## 🔮 Improvements With More Time

Given additional time, I would implement:

* Mobile navigation drawer with animations
* Active navigation highlighting while scrolling
* Framer Motion animations
* Better accessibility (ARIA labels and keyboard navigation)
* Unit and integration tests
* Performance optimization
* Lead capture form with backend integration
* Form validation using React Hook Form and Zod
* SEO enhancements with metadata and Open Graph tags

---

## 📸 Reference Website

https://enterprise.accredian.com/

This project is developed solely for educational and internship assessment purposes.

---

## 👨‍💻 Author

**Satyam Dixit**

* GitHub: https://github.com/satty2802
* LinkedIn: www.linkedin.com/in/satyam-dixit28

---

## 📄 License

This project is intended only for educational and internship assessment purposes.
