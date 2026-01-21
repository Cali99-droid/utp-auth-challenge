import { useAuthStore } from "../store";

/**
 * Account - Private page showing user information and token details
 */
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
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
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
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                />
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
