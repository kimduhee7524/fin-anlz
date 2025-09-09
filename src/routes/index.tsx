import { createBrowserRouter } from 'react-router-dom';
import DefaultLayout from '@/components/layout/default';
import HomePage from '@/pages/Home';

export const router = createBrowserRouter([
  {
    id: 'root',
    path: '/',
    element: <DefaultLayout />,
    children: [{ index: true, element: <HomePage /> }],
  },
]);

