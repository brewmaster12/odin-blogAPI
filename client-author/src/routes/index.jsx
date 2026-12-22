import App from '../App.jsx'
import Login from "../pages/Login.jsx"
import RequireAuthor from '../components/RequireAuthor.jsx';
import Dashboard from '../pages/Dashboard.jsx'
import NewPost from '../pages/EditPost.jsx'
import EditPost from '../pages/EditPost.jsx'

const routes = [
    {
        path: "/",
        element: <App />,
        children: [
            { path: "login", element: <Login /> },

            {
                element: <RequireAuthor />,
                children: [
                    { index: true, element: <Dashboard /> },
                    { path: "posts/new", element: <NewPost /> },
                    { path: "posts/:postId/edit", element: <EditPost /> },
                ]
            }
        ],
    },
]

export default routes;