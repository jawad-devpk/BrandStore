import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import AppRoutes from "./routes/AppRoutes";
import NavigationProgress from "./components/NavigationProgress";
import { HeaderProvider } from "./context/HeaderContext";

import "./App.css";

function App() {
  return (
    <HeaderProvider>
      <NavigationProgress />
      <div className="announcement-bar">Welcome to BrandStore</div>
      <Header />

      <div className="app-main">
        <AppRoutes />
      </div>

      <Footer />
    </HeaderProvider>
  );
}

export default App;
