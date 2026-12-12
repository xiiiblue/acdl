import Link from "next/link";
import { GithubLogo, Infinity as InfinityMark } from "@phosphor-icons/react/dist/ssr";
import { HeaderActions } from "./HeaderActions";
import { ThemeToggle } from "./ThemeToggle";
import { SiteSearch } from "./SiteSearch";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="ACDL · Agent协同研发体系首页">
      <InfinityMark size={42} weight="bold" aria-hidden="true" />ACDL
    </Link>
  );
}

export function SiteHeader({ reader = false }: { reader?: boolean }) {
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Brand />
        <HeaderActions reader={reader} />
        <div className="header-tools">
          <SiteSearch />
          <a className="icon-button github" href="https://github.com/xiiiblue/hive-acdl" target="_blank" rel="noopener noreferrer" aria-label="在GitHub查看ACDL项目" title="GitHub">
            <GithubLogo size={22} weight="fill" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
