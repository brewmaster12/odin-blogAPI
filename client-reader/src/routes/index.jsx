import App from '../App.jsx'
import Home from "../pages/Home.jsx"
import PostPage from "../pages/PostPage.jsx"
import Login from "../pages/Login.jsx"
import Signup from '../pages/Signup.jsx'

const routes = [
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <Home />},
            { path: "posts/:postId", element: <PostPage /> },
            { path: "login", element: <Login /> },
            { path: "signup", element: <Signup />}
        ],
    },
]

export default routes;