import { use } from 'react';
import { Link } from 'react-router';

import { UserContext } from '@/09-useContext/context/UserContext';
import { Button } from '@/components/ui/button';

export const AboutPage = () => {
  const { isAuthenticated, logout } = use(UserContext);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">About</h1>
      <hr />
      <div className="flex flex-col gap-2">
        {isAuthenticated && (
          <Link
            className="text-2xl hover:text-blue-500 underline"
            to="/profile"
          >
            Perfil
          </Link>
        )}

        {isAuthenticated ? (
          <Button variant="destructive" className="mt-4" onClick={logout}>
            Salir
          </Button>
        ) : (
          <Link className="text-2xl hover:text-blue-500 underline" to="/login">
            Iniciar sesión
          </Link>
        )}
      </div>
    </div>
  );
};
