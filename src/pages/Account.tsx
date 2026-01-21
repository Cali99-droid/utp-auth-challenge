import { useAuthStore } from "../store";

export const Account = () => {
  const { user, token } = useAuthStore();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-linear-to-br from-slate-100 to-slate-200 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Mi Cuenta</h1>

        {/* User Info Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
          <div className="bg-linear-to-r from-blue-600 to-blue-700 px-6 py-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>

              Información del Usuario
            </h2>
          </div>
          <div className="p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-sm font-medium text-slate-500 mb-1">Email</p>
                <p className="text-lg text-slate-800 font-semibold">
                  {user?.email || "No disponible"}
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-sm font-medium text-slate-500 mb-1">
                  Nombre de Usuario
                </p>
                <p className="text-lg text-slate-800 font-semibold">
                  {user?.preferredUsername || "No disponible"}
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-sm font-medium text-slate-500 mb-1">Nombre</p>
                <p className="text-lg text-slate-800 font-semibold">
                  {user?.name || "No disponible"}
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-sm font-medium text-slate-500 mb-1">
                  ID de Usuario
                </p>
                <p className="text-sm text-slate-800 font-mono break-all">
                  {user?.sub || "No disponible"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Token Details Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-linear-to-r from-emerald-600 to-emerald-700 px-6 py-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z" />
              </svg>



              Detalles del Token
            </h2>
          </div>
          <div className="p-6">
            <div className="bg-slate-900 rounded-lg p-4 overflow-hidden">
              <p className="text-xs font-medium text-slate-400 mb-2 uppercase tracking-wide">
                Access Token (JWT)
              </p>
              <div className="max-h-48 overflow-y-auto">
                <code className="text-sm text-emerald-400 font-mono break-all whitespace-pre-wrap">
                  {token || "No token available"}
                </code>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Este token se utiliza para autenticar las solicitudes a la API. Se
              almacena de forma segura en localStorage y se adjunta
              automáticamente a cada petición.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
