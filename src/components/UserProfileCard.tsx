
import Button from './Button';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
}

interface UserProfileCardProps {
  user: User;
  showEmail?: boolean;
  showRole?: boolean;
  onEdit?: (userId: string) => void;
  children?: React.ReactNode;
}

function UserProfileCard({
  user,
  showEmail = true,
  showRole = true,
  onEdit,
  children,
}: UserProfileCardProps) {
  return (
    <div className="mx-auto max-w-md bg-white text-black border rounded p-6 text-center">
      {user.avatarUrl && (
        <img
          src={user.avatarUrl}
          alt="user-avatar"
          width={100}
          className="mx-auto mb-3 rounded"
        />
      )}

      <h2 className="font-semibold">{user.name}</h2>
      {showEmail && <div className="text-sm">{user.email}</div>}
      {showRole && <div className="text-sm">{user.role}</div>}

      {onEdit && (
        <Button
          text="Edit Profile"
          className="w-full mt-3"
          onClick={() => onEdit(user.id)}
        />
      )}

      <div className="mt-3">{children}</div>
    </div>
  );
}

export default UserProfileCard;