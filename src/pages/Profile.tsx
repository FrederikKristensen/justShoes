import { useFavoriteContext } from '../context/FavoriteContext';

const Profile = () => {
  const { favorites } = useFavoriteContext();

  return (
    <main>
      <div className="h-screen overflow-y-auto scrollbar-gutter-both">
        <p>Profile</p>
        <p>Admin</p>
        <p>Favorites:</p>
        {favorites.map((e) => {
          return (
            <>
              <div>{e.name}</div>
            </>
          );
        })}
      </div>
    </main>
  );
};

export default Profile;
