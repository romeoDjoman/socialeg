import PrimarySidebar from './PrimarySidebar';
import TableOfContents from './TableOfContents';
import Footer from './Footer';
import BottomTabBar from './BottomTabBar';

export default function AppLayout({ 
  children,
  secondarySidebar,
  rightSidebar,
  maxWidthClass = "max-w-[800px]",
  bgClass = ""
}: { 
  children: React.ReactNode,
  secondarySidebar?: React.ReactNode,
  rightSidebar?: React.ReactNode | null,
  maxWidthClass?: string,
  bgClass?: string
}) {
  return (
    <div className="flex flex-row h-screen w-full overflow-hidden bg-background text-foreground relative">
      {/* Zone 1: Thin Sidebar (Desktop only) */}
      <PrimarySidebar />
      
      {/* Zone 2: Navigation Sidebar (Optional) */}
      {secondarySidebar}
      
      {/* Zone 3: Main Content */}
      <main className={`flex-1 flex flex-col items-center relative overflow-y-auto ${bgClass} pb-16 md:pb-0`} id="main-scroll-area">
        <div className={`w-full ${maxWidthClass} px-8 pb-4 pt-4 md:px-12 flex-1 flex flex-col`}>
          <div className="flex-1">
            {children}
          </div>
          <Footer />
        </div>
      </main>
      
      {/* Zone 4: Right Sidebar or Table of Contents */}
      {rightSidebar !== undefined ? rightSidebar : <TableOfContents />}

      {/* Zone 5: Mobile Bottom Navigation */}
      <BottomTabBar />
    </div>
  );
}
