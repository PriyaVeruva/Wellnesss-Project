import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import StickyButtons from "./components/StickyButtons/StickyButtons";
import AppRouter from "./AppRouter";

const App = () => {
	return (
		<div>
			<Header />
			<AppRouter />
			<Footer />
			<StickyButtons />
			
		</div>
	);
};

export default App;
