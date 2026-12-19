import Leader from '@/components/Leader/Leader.jsx';
import SmoothScroll from '@/components/SmoothScroll/SmoothScroll.jsx';
import AppRoutes from './AppRoutes.jsx';

export default function App() {
  return (
    <>
      <SmoothScroll>
        <AppRoutes />
      </SmoothScroll>
      <Leader />
    </>
  );
}
