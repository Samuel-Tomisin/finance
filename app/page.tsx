// import ComingSoon from '@/components/ComingSoon';
// import BrowserNavbar from '@/components/navbar';
import WelcomeSection from '@/components/KpiCard';
import LatestOrders from '@/components/LatestOrdersTable';
import SalesDashboard from '@/components/SalesChart';
import Sidebar from '@/components/sidebar';
import Topbar from '@/components/Topbar';
import { redirect } from 'next/navigation'


export default function Home() { 
  return (
    <div className='bg-gray-300'>
      <div className='flex'>
      <Sidebar/>
      <div>
      <Topbar/>
      <WelcomeSection/>
      <SalesDashboard/>
      <LatestOrders/>
      {/* <BrowserNavbar/> */}
      {/* <ComingSoon/> */}
      </div>
      </div>
    </div>
  );
}
