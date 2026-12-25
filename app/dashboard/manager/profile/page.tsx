import BusinessProfile from "@/app/dashboard/_components/views/BusinessProfile";
import Profile from "@/app/dashboard/profile/Profile";

export default function Page() {
  return (
    <div className="space-y-6">
      <BusinessProfile />
      <Profile />
    </div>
  );
}