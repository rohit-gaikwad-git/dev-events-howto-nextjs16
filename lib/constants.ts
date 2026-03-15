export type EventItem = {
  image: string;
  title: string;
  location: string;
  date: string;
  time: string;
  slug: string;
};

export const events : EventItem[] = [
    {
        title: "JSWorld Conference 2026",
        image: "/images/event1.png",
        slug: "jsworld-2026",
        location: "Amsterdam, Netherlands",
        date: "March 20, 2026",
        time: "09:00 AM"
    },
    {
        title: "Next.js Conf 2026",
        image: "/images/event2.png",
        slug: "nextjs-conf-2026",
        location: "San Francisco, CA",
        date: "April 15, 2026",
        time: "10:00 AM"
    },
    {
        title: "React Summit 2026",
        image: "/images/event3.png",
        slug: "react-summit-2026",
        location: "Berlin, Germany",
        date: "June 12, 2026",
        time: "09:30 AM"
    },
    {
        title: "Global AI Hackathon",
        image: "/images/event4.png",
        slug: "ai-hackathon-2026",
        location: "Online",
        date: "May 5, 2026",
        time: "12:00 PM"
    },
    {
        title: "DevOps Days Austin",
        image: "/images/event5.png",
        slug: "devops-days-austin-2026",
        location: "Austin, TX",
        date: "May 18, 2026",
        time: "08:00 AM"
    },
    {
        title: "Tech Meetup NYC",
        image: "/images/event6.png",
        slug: "tech-meetup-nyc-2026",
        location: "New York, NY",
        date: "April 22, 2026",
        time: "06:30 PM"
    }
];
