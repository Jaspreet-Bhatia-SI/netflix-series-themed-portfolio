import NetflixSeriesPortfolio from "@/components/netflix-series/NetflixSeriesPortfolio";
import ThemeRopeSwitcher from "@/components/ThemeRopeSwitcher";

export default function Home() {
  return (
    <>
      <ThemeRopeSwitcher
        theme="netflix-series"
        targetUrl="https://jbsi-netflix-studio.vercel.app"
      />
      <NetflixSeriesPortfolio />
    </>
  );
}
