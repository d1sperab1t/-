const benefits = [
  {
    number: "01",
    title: "轻创业扶持计划",
    lead: "分享热爱，也分享成长的回报。",
    text: "从第三期活动开始，每期邀约满 3 位新客户参加，本人即可免活动费参加当期活动；同时享受所邀新客户实付金额 10% 的分享奖励。",
    note: "免活动权益不限当期使用，仅限本人使用，不可折现。",
  },
  {
    number: "02",
    title: "专业成长扶持基金",
    lead: "12,800 成长积分，为下一次突破加码。",
    text: "可用于单项体育认证、山野梦想家成长计划与指定后端产品及服务，按规则最高可抵扣对应费用的 50%。",
    note: "具体积分抵扣规则及使用细则，以官方公布为准。",
  },
  {
    number: "03",
    title: "发起人旅行素材补贴",
    lead: "每一次出发，都是可持续的内容资产。",
    text: "成为莫沃斯记路家联合发起人后，每次自费参加官方活动，可获 ¥1,280 活动补贴，累计最多 10 次。",
    note: "补贴以直接抵扣活动费方式使用；同一期活动免费权益与补贴不可同时使用。",
  },
  {
    number: "04",
    title: "博主代理与品牌代言",
    lead: "让表达力，走向更大的合作现场。",
    text: "获得产品库博主代理权与品牌代言人身份。参与活动、内容分享及品牌共建，可逐步提升博主等级，解锁更多产品资源与合作权益。",
    note: "不同等级对应的产品库资源及代理折扣，以官方规则为准。",
  },
  {
    number: "05",
    title: "专属活动与生态权益",
    lead: "把山野，变成你生活中的长期坐标。",
    text: "赠送一次免活动费参与官方活动权益；莫沃斯「人生首野」全年不限次免费参加；享受亚健康生态周边产品专属折扣。",
    note: "免费活动权益仅限本人使用，不可折现。",
  },
];

const values = [
  ["一次免活动费参与权益", "¥6,980"],
  ["专业成长扶持基金（12,800 积分）", "最高可抵 ¥6,400"],
  ["发起人旅行素材官方补贴", "¥1,280 × 10"],
  ["品牌代言资格及博主代理权", "价值不可估量"],
];

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="shell hero-content">
          <p className="eyebrow">DOUBLE YOUNG × 莫沃斯</p>
          <div className="hero-copy">
            <p className="hero-kicker">2026 · 招募开启</p>
            <h1 id="hero-title">
              从山野到城市
              <span>跨界成长计划</span>
            </h1>
            <p className="hero-intro">
              为想跨界的 IP、博主与城市创作者，
              <br />
              在山野获得体验、成长与素材，
              <br />
              再将影响力带回城市。
            </p>
          </div>
          <div className="hero-bottom">
            <div className="price-block">
              <span>升级加入</span>
              <strong>¥12,800</strong>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#join">加入跨界成长计划 <span>↘</span></a>
              <a className="button button-quiet" href="#benefits">查看 5 大权益</a>
            </div>
          </div>
          <div className="hero-tags" aria-label="计划关键词">
            <span>跨界成长</span><span>山野素材</span><span>内容表达</span><span>品牌共建</span>
          </div>
        </div>
      </section>

      <section className="manifesto section">
        <div className="shell manifesto-layout">
          <p className="section-index">01 / WHY HERE</p>
          <div>
            <p className="eyebrow">不是离开城市，而是重新回到城市</p>
            <h2>在丈量城市的脚步中重启人生，<br />在感受文化中重新定义运动。</h2>
          </div>
          <p className="manifesto-copy">山野不是逃离，而是为城市生活蓄积新的能量、故事与可能。你将在运动、旅行、文化与社群中，获得真实体验、专业成长和可持续的内容素材。</p>
        </div>
        <div className="shell growth-path" aria-label="跨界成长路径">
          <div><span>01</span><h3>城市出发</h3><p>保留你的表达、连接与影响力。</p></div>
          <div><span>02</span><h3>走入山野</h3><p>用身体打开真实体验与成长。</p></div>
          <div><span>03</span><h3>回到城市</h3><p>把故事变成内容、合作与新身份。</p></div>
        </div>
      </section>

      <section className="identity section section-dark">
        <div className="shell">
          <div className="section-heading split-heading">
            <div><p className="section-index">02 / WHO YOU BECOME</p><h2>不只是参与者，<br />而是共同发起人。</h2></div>
            <p>一次升级，获得两项核心身份与一项合作身份；从参加活动，走向参与一条成长路径的共建。</p>
          </div>
          <div className="identity-grid">
            <article className="identity-card"><span>核心身份 / 01</span><h3>Double Young<br />城市体校联合创始人</h3><p>进入城市运动、体验与社群共建网络。</p><b>DY</b></article>
            <article className="identity-card"><span>核心身份 / 02</span><h3>莫沃斯「记路家」<br />联合发起人</h3><p>参与路线、内容、活动与品牌生态的共同发起。</p><b>MW</b></article>
            <article className="identity-card identity-card-accent"><span>合作身份 / 03</span><h3>专属赛事<br />品牌代言人</h3><p>获得博主代理、品牌合作与赛事内容共创机会。</p><b>+</b></article>
          </div>
        </div>
      </section>

      <section id="benefits" className="benefits section">
        <div className="shell">
          <div className="section-heading"><p className="section-index">03 / WHAT YOU GET</p><p className="eyebrow">5 大跨界扶持权益</p><h2>把热爱，变成能力与可能。</h2></div>
          <div className="benefit-list">
            {benefits.map((benefit) => <article className="benefit" key={benefit.number}>
              <p className="benefit-number">{benefit.number}</p>
              <div><h3>{benefit.title}</h3><p className="benefit-lead">{benefit.lead}</p></div>
              <div className="benefit-description"><p>{benefit.text}</p><small>{benefit.note}</small></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="value section section-paper">
        <div className="shell value-layout">
          <div><p className="section-index">04 / VALUE</p><p className="eyebrow">一笔清晰的权益账</p><h2>12,800 元，<br />换来的不只是一次升级。</h2></div>
          <div className="value-table">
            {values.map(([label, amount]) => <div className="value-row" key={label}><span>{label}</span><strong>{amount}</strong></div>)}
            <div className="value-total"><span>已量化权益价值</span><strong>¥26,180+</strong><p>以及持续增长的身份、内容与合作机会。</p></div>
          </div>
        </div>
      </section>

      <section className="recruit section">
        <div className="shell recruit-layout">
          <div><p className="section-index">05 / WHO WE SEEK</p><h2>我们正在寻找<br />愿意重新出发的你。</h2></div>
          <ul>
            <li>想从城市生活中找回身体感受与真实体验的人</li>
            <li>有表达欲、有内容能力，或正在成为博主、IP、主理人的人</li>
            <li>希望将运动、旅行、文化与个人品牌结合的人</li>
            <li>不甘于只参加活动，更想参与共建的人</li>
          </ul>
          <p className="recruit-quote">你不必先成为头部博主。<br />只要愿意出发、记录、连接与共建。</p>
        </div>
      </section>

      <section id="join" className="join section-dark">
        <div className="shell join-layout">
          <p className="eyebrow">THE NEXT ROUTE STARTS HERE</p>
          <h2>从山野出发，<br />带着新的成长与故事回到城市。</h2>
          <div><p>¥12,800 升级加入</p><a className="button button-primary" href="mailto:hello@example.com?subject=申请加入跨界成长计划">申请加入跨界成长计划 <span>↗</span></a></div>
          <p className="join-note">请将此处邮箱替换为官方招募联系方式。</p>
        </div>
      </section>
      <footer className="footer"><div className="shell"><span>DOUBLE YOUNG × 莫沃斯</span><span>从山野到城市 / 跨界成长计划</span></div></footer>
    </main>
  );
}
