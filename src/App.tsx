import { Article } from "./components/Article";
import { ArticleTitle } from "./components/ArticleTitle";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";
import { AppContextProvider } from "./context";

function App() {
  return (
    <AppContextProvider>
      <main>
        <Navigation />
        <Article>
          <ArticleTitle />
        </Article>
        <Footer />
      </main>
    </AppContextProvider>
  );
}

export default App;
