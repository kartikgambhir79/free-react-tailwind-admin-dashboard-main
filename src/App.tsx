import { AuthProvider } from "./context/AuthContext";
import AppToaster from "./components/common/Toaster";
import AppRoutes from "./routes";

export default function App() {
  return (
    <AuthProvider>
      <AppToaster />
      <AppRoutes />
    </AuthProvider>
  );
}
