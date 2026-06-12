"use client";

import Image from "next/image";
import { useState } from "react";

const environmentSlides = [
  {
    src: "/assets/store-reception.png",
    alt: "高端宠物洗护店前厅接待区和产品陈列区",
    title: "前厅接待与等候区",
    description:
      "温润木饰面、通透玻璃隔断和舒适沙发，让主人能安心等候，也能看见护理动线。",
    area: "Reception"
  },
  {
    src: "/assets/store-bathing-spa.png",
    alt: "高端宠物洗护店独立洗护水疗区",
    title: "独立洗护水疗区",
    description:
      "分舱洗护、玻璃门隔离和抬高浴缸，降低交叉干扰，也方便完成分区清洁消毒。",
    area: "Bath Spa"
  },
  {
    src: "/assets/store-grooming-suite.png",
    alt: "高端宠物洗护店造型修剪与烘干护理区",
    title: "造型修剪与烘干区",
    description:
      "独立美容台、静音烘干舱和整齐工具位，让修剪、梳毛、吹干都更安静有序。",
    area: "Grooming"
  }
];

const services = [
  {
    icon: "泡",
    title: "基础香波洗护",
    text: "低敏香波、耳道清洁、吹干梳毛、基础足底护理，适合每月日常清洁。"
  },
  {
    icon: "剪",
    title: "造型修剪",
    text: "按犬猫品种与生活习惯设计造型，包含面部、身体、脚型和尾部精修。"
  },
  {
    icon: "护",
    title: "皮毛养护",
    text: "针对打结、换毛、干燥、异味等情况，搭配深层梳理和护毛素护理。"
  },
  {
    icon: "幼",
    title: "幼宠适应课",
    text: "用更慢节奏熟悉水声、吹风和触碰，让第一次洗护留下轻松记忆。"
  }
];

const prices = [
  {
    tag: "日常清洁",
    title: "轻盈洗护",
    description: "适合短毛犬猫和常规清洁。",
    price: "¥108",
    featured: false,
    items: ["基础沐浴吹干", "耳道与眼周清洁", "足底毛与趾甲护理"]
  },
  {
    tag: "热门推荐",
    title: "精致洗剪",
    description: "适合需要修型、去浮毛和整体造型的宠物。",
    price: "¥208",
    featured: true,
    items: ["全套基础洗护", "身体造型修剪", "深层梳毛与护毛", "护理状态反馈"]
  },
  {
    tag: "进阶护理",
    title: "皮毛焕新",
    description: "适合换毛期、毛发干燥或容易异味的宠物。",
    price: "¥268",
    featured: false,
    items: ["定制香波与护毛素", "开结与废毛处理", "皮肤状态记录", "居家养护建议"]
  }
];

const reviews = [
  {
    image: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=200&q=80",
    alt: "柴犬头像",
    name: "布丁主人",
    text: "以前洗澡会一直发抖，这次美容师很有耐心，结束后毛特别蓬，耳朵也清理得很干净。"
  },
  {
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=200&q=80",
    alt: "猫咪头像",
    name: "团子主人",
    text: "猫咪比较胆小，店里没有硬来，会中途发状态照片。回家后味道清爽，不是很冲的香精味。"
  },
  {
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=200&q=80",
    alt: "金毛头像",
    name: "可乐主人",
    text: "大狗洗得很细，脚底和尾巴都处理到了。价格提前说清楚，没有临时加一堆项目。"
  },
  {
    image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=200&q=80",
    alt: "贵宾犬头像",
    name: "奶盖主人",
    text: "第一次做造型前沟通得很细，会问平时散步、打理习惯和能接受的长度。修完不是模板感，脸型和腿型都很精神。"
  },
  {
    image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=200&q=80",
    alt: "橘猫头像",
    name: "年糕主人",
    text: "家里猫咪很抗拒吹风，美容师分段安抚，还会提前说明可能需要休息。接回家状态很放松，毛也顺了很多。"
  },
  {
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=200&q=80",
    alt: "柯基头像",
    name: "豆包主人",
    text: "预约时间很准，到店先检查皮肤和脚垫。洗完会把耳朵、指甲、掉毛情况说清楚，后续护理建议也很实用。"
  },
  {
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=200&q=80",
    alt: "猫咪头像",
    name: "小满主人",
    text: "店里没有浓重香味，环境干净明亮。中途收到照片很安心，回家后小满没有一直舔毛，说明产品比较温和。"
  }
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const reviewLoop = [...reviews, ...reviews];

  const showSlide = (index: number) => {
    setActiveSlide((index + environmentSlides.length) % environmentSlides.length);
  };

  return (
    <>
      <header className="topbar">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="PAPAXIA 宠物洗护店首页">
            <span className="brand-mark">爪</span>
            <span>PAPAXIA 宠物洗护</span>
          </a>
          <div className="nav-links">
            <a href="#services">洗护项目</a>
            <a href="#experience">护理体验</a>
            <a href="#pricing">套餐价格</a>
            <a href="#reviews">客户评价</a>
            <a href="#location">门店位置</a>
          </div>
          <a className="nav-cta" href="#booking">预约洗护</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">温柔洗护 · 透明护理 · 每只毛孩都有专属方案</p>
              <h1 id="hero-title">让毛孩干净、放松，也更漂亮。</h1>
              <p>
                从基础沐浴到造型修剪，PAPAXIA 用低刺激产品、可视化护理流程和耐心安抚，让宠物洗护不再是一场拉扯。
              </p>
              <div className="hero-actions">
                <a className="primary-btn" href="#booking">立即预约</a>
                <a className="secondary-btn" href="#pricing">查看套餐</a>
              </div>
              <div className="hero-stats" aria-label="门店数据">
                <div className="stat">
                  <strong>4.9/5</strong>
                  <span>用户满意评分</span>
                </div>
                <div className="stat">
                  <strong>10:00</strong>
                  <span>到店时间至 20:00</span>
                </div>
                <div className="stat">
                  <strong>30min</strong>
                  <span>到店健康初检</span>
                </div>
                <div className="stat">
                  <strong>1v1</strong>
                  <span>专属美容师服务</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services" id="services" aria-labelledby="services-title">
          <div className="section-inner">
            <div className="section-heading">
              <h2 id="services-title">覆盖日常清洁、皮毛护理和精致造型。</h2>
              <p>
                每次服务前都会确认宠物年龄、体重、皮肤状态和性格偏好，减少应激，也避免过度护理。
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-icon" aria-hidden="true">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experience" id="experience" aria-labelledby="experience-title">
          <div className="section-inner experience-layout">
            <div>
              <p className="eyebrow">护理体验</p>
              <h2 id="experience-title">看得见的安心流程，摸得到的蓬松手感。</h2>
              <p>
                我们把洗护拆成可沟通、可确认、可追踪的步骤。美容师会在关键节点记录皮肤、耳朵、趾甲和毛发状态，护理完成后给出居家建议。
              </p>
              <ul className="check-list">
                <li><b>1</b><span>到店先做基础观察，确认是否有红疹、打结、外伤或明显紧张反应。</span></li>
                <li><b>2</b><span>洗护区域分区消毒，毛巾、梳具、吹水设备按宠物体型独立准备。</span></li>
                <li><b>3</b><span>护理后同步照片和建议，方便主人了解这次毛孩的真实状态。</span></li>
              </ul>
            </div>
            <div className="environment-carousel" aria-label="店内环境展示">
              <div className="environment-track">
                {environmentSlides.map((slide, index) => (
                  <article
                    className={`environment-slide ${index === activeSlide ? "is-active" : ""}`}
                    key={slide.title}
                  >
                    <Image src={slide.src} alt={slide.alt} fill sizes="(max-width: 900px) 100vw, 55vw" />
                    <div className="environment-caption">
                      <div>
                        <h3>{slide.title}</h3>
                        <p>{slide.description}</p>
                      </div>
                      <span className="environment-area">{slide.area}</span>
                    </div>
                  </article>
                ))}
              </div>
              <button className="carousel-btn prev" type="button" aria-label="上一张店内环境" onClick={() => showSlide(activeSlide - 1)}>‹</button>
              <button className="carousel-btn next" type="button" aria-label="下一张店内环境" onClick={() => showSlide(activeSlide + 1)}>›</button>
              <div className="carousel-dots" aria-label="选择店内环境图片">
                {environmentSlides.map((slide, index) => (
                  <button
                    className={`carousel-dot ${index === activeSlide ? "is-active" : ""}`}
                    type="button"
                    aria-label={`查看${slide.title}`}
                    onClick={() => showSlide(index)}
                    key={slide.title}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pricing" id="pricing" aria-labelledby="pricing-title">
          <div className="section-inner">
            <div className="section-heading">
              <h2 id="pricing-title">按体型和护理深度选择套餐。</h2>
              <p>
                以下为参考价，长毛、严重打结、特殊品种或攻击性较强的宠物会在服务前单独确认。
              </p>
            </div>
            <div className="price-grid">
              {prices.map((item) => (
                <article className={`price-card ${item.featured ? "featured" : ""}`} key={item.title}>
                  <span className="tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="price">{item.price} <small>起</small></div>
                  <ul>
                    {item.items.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <a className={item.featured ? "primary-btn" : "secondary-btn"} href="#booking">预约这个套餐</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews" id="reviews" aria-labelledby="reviews-title">
          <div className="section-inner">
            <div className="section-heading">
              <h2 id="reviews-title">主人放心，毛孩也愿意再来。</h2>
              <p>真实门店网页可把这里替换为大众点评、小红书或私域客户评价截图。</p>
            </div>
            <div className="review-carousel" aria-label="客户评价轮播">
              <div className="review-track">
                {reviewLoop.map((review, index) => (
                  <article className="review-card" key={`${review.name}-${index}`}>
                    <div className="review-top">
                      <div className="avatar">
                        <Image src={review.image} alt={review.alt} width={58} height={58} />
                      </div>
                      <div>
                        <h3>{review.name}</h3>
                        <div className="stars" aria-label="五星评价">★★★★★</div>
                      </div>
                    </div>
                    <p>{review.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="location" id="location" aria-labelledby="location-title">
          <div className="section-inner location-layout">
            <div className="location-copy">
              <p className="eyebrow">门店位置</p>
              <h2 id="location-title">就在陕西北路 1620 号，洗护前后都好找。</h2>
              <p>
                按你提供的地图标记位置，我们把门店落在陕西北路旁，靠近周边住宅、街区与绿地。页面地图采用 AI 绘制的清爽宠物店风格，不依赖第三方地图加载。
              </p>
              <div className="address-card">
                <strong>上海市宜川路街道陕西北路1620号</strong>
                <span>到店时搜索 PAPAXIA 宠物洗护，或直接定位陕西北路1620号。</span>
              </div>
            </div>
            <div className="map-card" aria-label="PAPAXIA 宠物洗护门店位置示意图">
              <Image src="/assets/store-location-map.png" alt="AI 绘制的 PAPAXIA 宠物洗护门店位置示意地图" fill sizes="(max-width: 900px) 100vw, 55vw" />
              <div className="map-badge">
                <strong>PAPAXIA 宠物洗护</strong>
                <span>上海市宜川路街道陕西北路1620号</span>
              </div>
            </div>
          </div>
        </section>

        <section className="booking" id="booking" aria-labelledby="booking-title">
          <div className="booking-panel">
            <div>
              <p className="eyebrow">预约到店</p>
              <h2 id="booking-title">把洗护时间留给我们，把拥抱留给你。</h2>
              <p>
                营业时间：周一至周日 10:00-20:00。建议提前 1 天预约，高峰期可提前 3 天锁定美容师档期。
              </p>
            </div>
            <div className="contact-box" aria-label="预约联系方式">
              <div className="contact-row"><span>电</span><strong>电话：400-888-6620</strong></div>
              <div className="contact-row"><span>微</span><strong>微信：PAPAXIA-PET</strong></div>
              <div className="contact-row"><span>时</span><strong>到店时间：10:00-20:00</strong></div>
              <div className="contact-row"><span>址</span><strong>地址：上海市宜川路街道陕西北路1620号</strong></div>
              <a className="primary-btn" href="tel:4008886620">拨打电话预约</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        © 2026 PAPAXIA 宠物洗护店 · 温柔对待每一次相遇
      </footer>
    </>
  );
}
