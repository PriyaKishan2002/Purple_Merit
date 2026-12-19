# Creators.app – Creator Booking Platform

A frontend booking platform designed for creators to manage their availability, handle brand collaboration requests, and manage upcoming calls.

This project is built using React and Tailwind CSS, with a focus on recreating the provided UI design and implementing interactive frontend workflows using sample data.

## Features

### 1. Booking Dashboard
- View booking requests and upcoming calls.
- Track booking statistics.
- View past calls and pending requests.
- Accept or decline booking requests.
- View call and fan details.

### 2. Availability Management
- Configure weekly availability.
- Add multiple time slots for each day.
- Copy availability settings across days.
- Set unavailable dates.
- Configure booking rules, including:
  - Break between calls.
  - Notice before a booking.
  - How far in advance people can book.
- Switch between Availability and Pricing sections.

### 3. Booking Requests
- View incoming brand collaboration requests.
- Accept or decline requests.
- Display confirmation and feedback messages.
- View booking details.

### 4. Upcoming Call Notification
A simulated upcoming-call notification is implemented to demonstrate how creators are notified about scheduled calls.

- The notification appears only on the `/booking` page.
- It appears automatically after a configured delay.
- It displays sample call information.
- It supports actions such as opening the call lobby, requesting a reminder, and dismissing the notification.

The notification uses mock data and simulated timing. It does not connect to an actual calling service.

### 5. Authentication UI
- Email-based sign-in flow.
- Mobile number sign-in option.
- Email validation.
- Google and Apple sign-in UI options.
- Sample user data to demonstrate existing-user and new-user flows.

## Simulated Call Notification

The call notification uses a configurable delay:

```jsx
<UpcomingCallNotification
  startAfterMs={15000}
  onOpenLobby={() => {
    console.log("Opening Kabir's call lobby");
  }}
/>
```

`startAfterMs` controls when the notification appears. For example, `15000` means 15 seconds after the component mounts.

The notification demonstrates two sample call states:

- **Starts in 8 min:** Displays an upcoming call with a countdown-style status.
- **LIVE NOW:** Demonstrates the state when the scheduled call is ready to begin.

These states are simulated for demonstration purposes. They are not driven by a real calendar, backend, or live call session.

The notification also supports:
- **Open lobby:** Simulates opening the call lobby.
- **Remind me in 5 min:** Hides the notification temporarily and displays it again after five minutes.
- **Close:** Dismisses the notification.

## Sample Data

This project currently uses local sample data to demonstrate the interface and interactions.

Examples include:
- Creator and brand names.
- Booking requests and call details.
- Upcoming and past calls.
- Booking statistics.
- Availability dates and time slots.
- Authentication users.

The sample user records are maintained in:

`src/data/sampUsers.js`

The booking and dashboard data are frontend demonstration data, not records retrieved from a production API.

## Tech Stack

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Lucide React

## Project Setup

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd YOUR_PROJECT_FOLDER
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

### Production Build

To generate a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Routes

| Route | Description |
|---|---|
| `/` | Landing and authentication page |
| `/preview` | Website preview |
| `/booking` | Creator booking dashboard and availability management |

## Notes

- This is a frontend-only implementation.
- Sample data is used to demonstrate the different screens and workflows.
- Call notifications and call status changes are simulated.
- Authentication buttons are UI demonstrations and are not connected to Google, Apple, or a real authentication provider.
- Booking actions and availability changes are handled on the frontend and are not persisted to a backend.
- No real video or voice calls are initiated.

---

**Built as a frontend assignment using React and Tailwind CSS.**