import React from "react";
import ProfileCard from "./ProfileCard";

const users = [
  {
    name: "Ram Narayan",
    role: "Full Stack Developer",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    socialLinks: ["#", "#", "#", "#"],
    likes: ["60k", "60k", "60k"]
  },
  {
    name: "Sita Sharma",
    role: "UI/UX Designer",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    socialLinks: ["#", "#", "#", "#"],
    likes: ["45k", "32k", "20k"]
  },
  {
    name: "Hari Prasad",
    role: "Backend Engineer",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    socialLinks: ["#", "#", "#", "#"],
    likes: ["70k", "55k", "48k"]
  }
];

const App = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map((user, index) => (
          <ProfileCard
            key={index}
            name={user.name}
            role={user.role}
            image={user.image}
            socialLinks={user.socialLinks}
            likes={user.likes}
          />
        ))}
      </div>
    </div>
  );
};

export default App;