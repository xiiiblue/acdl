import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Brand } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-top">
        <div>
          <Brand />
          <p>源自蜂巢研发实践 · <span>Agent协同研发体系</span></p>
          <span className="version-badge">V1.2.0</span>
        </div>
        <nav aria-label="手册">
          <strong>阅读手册</strong>
          <Link href="/#chapters">手册目录</Link>
          <Link href="/chapters/04">完整案例</Link>
          <Link href="/chapters/12">流程选择</Link>
        </nav>
        <nav aria-label="附录">
          <strong>附录速查</strong>
          <Link href="/chapters/13">术语与对象</Link>
          <Link href="/chapters/14">状态与命令</Link>
          <Link href="/chapters/15">验证追踪</Link>
        </nav>
        <nav aria-label="开源项目">
          <strong>开源资源</strong>
          <a href="https://github.com/xiiiblue/hive-acdl" target="_blank" rel="noopener noreferrer">规范与模板<ArrowUpRight size={13} /></a>
          <a href="https://github.com/xiiiblue/hive-acdl/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">项目许可 · Apache-2.0</a>
          <a href="https://github.com/xiiiblue/acdl/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">网站许可 · Apache-2.0</a>
        </nav>
        <nav aria-label="相关项目">
          <strong>相关项目</strong>
          <a href="https://www.bluexiii.com/hive/">蜂巢<ArrowUpRight size={13} /></a>
          <a href="https://www.bluexiii.com/flow/">HiveFlow<ArrowUpRight size={13} /></a>
          <a href="https://www.bluexiii.com/fde/">HiveFDE<ArrowUpRight size={13} /></a>
        </nav>
      </div>
      <div className="site-container footer-bottom">
        <span>Agent Collaborative Development Lifecycle</span>
        <span className="site-counter" aria-label="站点访问统计">
          <span id="busuanzi_container_site_uv">访客 <strong id="busuanzi_value_site_uv" /></span>
          <span id="busuanzi_container_site_pv">浏览 <strong id="busuanzi_value_site_pv" /></span>
        </span>
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">鲁ICP备18050487号-1</a>
      </div>
    </footer>
  );
}
