import App from '../App.jsx'
//import Home from "../pages/Home.jsx"
//import PostPage from "../pages/PostPage.jsx"
import Login from "../pages/Login.jsx"
import RequireAuthor from '../components/RequireAuthor.jsx';

const routes = [
    {
        path: "/",
        element: <App />,
        children: [
            { path: "login", element: <Login /> },

            {
                element: <RequireAuthor />,
                children: [
                    {}
                ]
            }
        ],
    },
]

export default routes;