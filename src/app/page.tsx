'use client';

import { motion } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Lightbulb,
  Target,
  Zap,
  MessageSquare,
  Bot,
  TrendingUp,
  Sparkles,
  Quote,
  ChevronDown,
  ExternalLink,
  Cpu,
  BrainCircuit,
  Rocket,
  Shield,
  Database,
  ArrowRight,
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import AnimatedSection from '@/components/AnimatedSection';

// Speaker data
const speakers = [
  {
    name: 'Dexter',
    company: 'Dentsu 電通',
    role: '創意與新興技術推動者',
    description: '從2017年投入幣圈，擔任自媒體與KOL，2020年回歸電通。主導台灣第一個大型品牌NFT專案及第一個生成式AI行銷專案。專注於如何利用AI將創意工作流程化、自動化。',
    quote: 'AI模型雖由中心化大型企業開發，卻提供了去中心化的技術賦能，讓每個人都能獲取過去無法獲得的能力。',
    panel: 1,
  },
  {
    name: 'Ian',
    company: '肖準行銷',
    role: '創辦人',
    description: '肖準行銷近期被台郡集團併購，證明行銷專業結合新科技具有巨大的資本價值。開發了Moana、Banana、Pandora等多款AI Agent。',
    quote: 'AI是「天道酬勤」的體現，是賦予個人挑戰巨人的工具。',
    panel: 1,
  },
  {
    name: 'Edgar',
    company: 'SparkLabs Taiwan',
    role: '創辦人',
    description: '曾是知名應用Whoscall的創始營運長，擁有豐富的國際市場拓展經驗。SparkLabs旨在協助台灣AI新創進軍國際市場。',
    quote: '行銷的目標不應只是「被看見」，而是要追求「被記住」與「被分享」。',
    panel: 1,
  },
  {
    name: 'James Lee',
    company: 'MomentX',
    role: '創辦人',
    description: '打造無程式碼Agentic AI SaaS平台，讓個人工作者或中小型企業能輕鬆建構專屬的AI Agent，處理日常營運中的自動化任務。',
    quote: 'AI Agent就是「有手的AI」。傳統AI主要負責對話與思考，而AI Agent則具備「執行」任務的能力。',
    panel: 2,
  },
  {
    name: '婷婷 Tina',
    company: 'Friday AI 特助',
    role: '創辦人',
    description: '從開發「AI女友」到創立Friday AI。發現市場上對於IG、Threads等社群平台的訊息與留言自動化回覆有巨大需求。',
    quote: 'Friday AI的核心特色在於「極度擬人化」，目標是讓客戶的粉絲完全無法察覺是在與AI互動。',
    panel: 2,
  },
];

// Key insights data
const keyInsights = [
  {
    icon: TrendingUp,
    title: '內容通膨時代來臨',
    description: '當AI生成內容氾濫時，大眾會逐漸對有「機味」的文章感到厭煩。真正的機會在於創造出有溫度、真實且獨特的內容。',
    speaker: 'Ian',
  },
  {
    icon: Target,
    title: '從工具到策略思維',
    description: '不要過度依賴過去的成功模式。在採用任何新AI工具前，都應先明確行銷目的，並設計完整的用戶旅程，形成有效流量的閉環。',
    speaker: 'Edgar',
  },
  {
    icon: Zap,
    title: '自動化工作流程',
    description: '將日常工作流程拆解，找出最繁瑣、最不想做的重複性任務，並嘗試將其自動化。僅是精通Agent的基礎應用，就足以在職場上超越許多人。',
    speaker: 'Dexter',
  },
  {
    icon: Shield,
    title: '負責任的AI',
    description: '企業需要能為其產出負責的AI系統。未來的機會在於打通跨部門的數據與流程，讓AI成為可信賴的工作夥伴。',
    speaker: 'Edgar',
  },
  {
    icon: BrainCircuit,
    title: 'AI Agent 的本質',
    description: 'AI Agent就是「有手的AI」。不只是對話與思考，更具備執行任務的能力。未來的具身化AI將是AI Agent在物理世界的延伸。',
    speaker: 'James',
  },
  {
    icon: Database,
    title: 'AI 可讀性優化',
    description: '行銷人必須重視官網與產品介紹頁面的「AI可讀性」。在未來以AI為主要搜尋入口的時代，品牌將會錯失大量曝光機會。',
    speaker: 'James',
  },
];

// Action items
const actionItems = [
  {
    title: '了解 AI Agent',
    description: '從最簡單的步驟開始，真正去理解什麼是AI Agent，以及它能如何協助你的工作。',
  },
  {
    title: '關注 Threads 平台',
    description: '該平台演算法有利於自然流量的爆發性增長，是實現高ROAS的關鍵。',
  },
  {
    title: '把握短影音紅利',
    description: '短影音內容是一種可累積的數位資產，其流量效益具有長尾效應。',
  },
  {
    title: '多AI交叉驗證',
    description: '採用多AI交叉驗證策略，降低依賴單一來源所帶來的錯誤與幻覺風險。',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f7]">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-20 left-20 w-96 h-96 bg-[#8b7355]/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              活動回顧
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            佈局 2026！
            <br />
            <span className="text-[#b39b7d]">AI x MarTech</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto font-light"
          >
            讓 AI 為行銷人賦能
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base md:text-lg text-white/60 mb-12 max-w-2xl mx-auto"
          >
            探討AI為品牌行銷帶來的機會，以及AI Agent如何改變世界。
            <br />
            匯集產業專家、投資人、創業者與行銷人員的深度對談。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 text-white/70 text-sm"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>2026 年 1 月 21 日</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>18:30 - 21:30</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>TTA 台北市松山區</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown className="w-8 h-8 text-white/40" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Event Overview */}
      <section id="overview" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-[#8b7355] text-sm font-medium tracking-wider uppercase">
                Event Overview
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                活動概覽
              </h2>
              <div className="section-divider" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="prose prose-lg max-w-none text-[#4a4a4a] leading-relaxed">
              <p className="text-lg md:text-xl font-light mb-8">
                本次「給行銷人的AI小聚」是一場深入探討人工智慧在行銷領域應用的專業盛會，匯集了產業專家、投資人、創業者與行銷人員。
              </p>
              <p className="mb-6">
                活動分為兩大主題，<strong>上半場</strong>聚焦於「AI為品牌行銷帶來的機會」，探討了2024年的趨勢、AI生成內容的挑戰（內容通膨）、行銷人員的不可取代性，以及投資人視角下的創業機會。
              </p>
              <p>
                <strong>下半場</strong>則深入解析「AI代理人（AI Agent）如何改變世界」，由第一線開發者展示了如何透過AI Agent實現社群回覆、預約排程、專案管理等工作的全自動化，並討論了如何選擇與應用AI Agent，以及如何規避其潛在風險。
              </p>
            </div>
          </AnimatedSection>

          {/* Stats */}
          <AnimatedSection delay={0.3}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
              {[
                { number: '5', label: '位講者' },
                { number: '2', label: '場對談' },
                { number: '100+', label: '位參與者' },
                { number: '3', label: '小時精華' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="text-center p-6 bg-[#f5f3f0] rounded-2xl"
                >
                  <div className="text-3xl md:text-4xl font-bold text-[#8b7355] mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-[#6b6b6b]">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Panel 1 */}
      <section id="panel1" className="py-24 px-6 bg-[#f5f3f0]">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-[#8b7355] text-sm font-medium tracking-wider uppercase">
                Panel 1
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
                AI 為品牌行銷帶來的機會
              </h2>
              <p className="text-[#6b6b6b] max-w-2xl mx-auto">
                從品牌實戰、代理商視角與創投觀點出發，探討如何為 2026 強勢佈局
              </p>
              <div className="section-divider mt-8" />
            </div>
          </AnimatedSection>

          {/* Panel 1 Topics */}
          <div className="space-y-12">
            {/* Product Demo: Pandora */}
            <AnimatedSection delay={0.1}>
              <div className="card p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-[#8b7355]/10 rounded-xl">
                    <Database className="w-6 h-6 text-[#8b7355]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">
                      Pandora 輿情分析 AI
                    </h3>
                    <p className="text-sm text-[#8b7355]">肖準行銷 產品演示</p>
                  </div>
                </div>
                <p className="text-[#4a4a4a] mb-4">
                  Pandora是一個專門爬取並分析社群平台Threads內容的AI。能超越傳統搜尋引擎，深入挖掘網路輿情，自動下達類SQL指令，從大量貼文中篩選出關鍵資訊。
                </p>
                <ul className="space-y-2 text-[#4a4a4a]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8b7355] mt-1">•</span>
                    分析網友熱議話題與消費者正負面情緒
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8b7355] mt-1">•</span>
                    快速生成視覺化的數據分析報告
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8b7355] mt-1">•</span>
                    提供比一般AI更「接地氣」的深度洞察
                  </li>
                </ul>
              </div>
            </AnimatedSection>

            {/* Product Demo: Banana Split */}
            <AnimatedSection delay={0.2}>
              <div className="card p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-[#8b7355]/10 rounded-xl">
                    <Sparkles className="w-6 h-6 text-[#8b7355]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">
                      Banana Split 廣告素材生成 AI
                    </h3>
                    <p className="text-sm text-[#8b7355]">肖準行銷 產品演示</p>
                  </div>
                </div>
                <p className="text-[#4a4a4a] mb-4">
                  高效的圖像生成工具。使用者上傳一張產品照，AI會先分析圖片內容、目標客群、視覺風格，並自動生成五組不同的創意prompt。
                </p>
                <ul className="space-y-2 text-[#4a4a4a]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8b7355] mt-1">•</span>
                    一鍵同時生成五張風格各異的廣告圖
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8b7355] mt-1">•</span>
                    「合併模式」可將人物與產品圖無縫結合
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8b7355] mt-1">•</span>
                    如同視覺版Figma，快速組合、調整各種尺寸素材
                  </li>
                </ul>
              </div>
            </AnimatedSection>

            {/* Key Discussion: AI時代行銷人的不可取代性 */}
            <AnimatedSection delay={0.3}>
              <div className="card p-8 border-l-4 border-[#8b7355]">
                <h3 className="text-xl font-bold mb-6">
                  AI時代下行銷人的不可取代性
                </h3>
                <div className="space-y-6">
                  <div className="quote-card bg-[#f5f3f0] p-6 rounded-xl">
                    <p className="text-[#4a4a4a] italic mb-4">
                      「AI生成的創意就是創意，人類的角色會越來越小。但有三種角色短期內難以被取代：能清晰構思創意目標的「發想者」、做出最終決策的「選擇者」、以及能設計AI工作流程的「結構建構者」。」
                    </p>
                    <p className="text-sm text-[#8b7355] font-medium">
                      — Dexter, Dentsu 電通
                    </p>
                  </div>
                  <div className="quote-card bg-[#f5f3f0] p-6 rounded-xl">
                    <p className="text-[#4a4a4a] italic mb-4">
                      「AI是賦予個人挑戰巨人的工具。關鍵在於是否有「勇氣」拿起AI這個「鋤頭」，去挑戰既有的市場格局。文組背景的人更應該勇敢學習新技能，因為AI大幅降低了學習門檻。」
                    </p>
                    <p className="text-sm text-[#8b7355] font-medium">
                      — Ian, 肖準行銷
                    </p>
                  </div>
                  <div className="quote-card bg-[#f5f3f0] p-6 rounded-xl">
                    <p className="text-[#4a4a4a] italic mb-4">
                      「年輕人應多花時間體驗生活，因為最好的創意來自真實感受。AI時代的核心價值在於「以終為始」的策略思維、擁有並活用「有用數據」，以及促進「跨部門協作」的能力。」
                    </p>
                    <p className="text-sm text-[#8b7355] font-medium">
                      — Edgar, SparkLabs Taiwan
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Investment Perspective */}
            <AnimatedSection delay={0.4}>
              <div className="card p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-[#8b7355]/10 rounded-xl">
                    <Rocket className="w-6 h-6 text-[#8b7355]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">
                      投資人視角：AI 創業風口
                    </h3>
                    <p className="text-sm text-[#8b7355]">Edgar, SparkLabs</p>
                  </div>
                </div>
                <div className="space-y-4 text-[#4a4a4a]">
                  <p>
                    單純的「AI Wrapper」熱潮已過。現在的投資風口在於具備深度「產業知識」的「垂直型AI」。
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-[#8b7355] mt-1">•</span>
                      青睞該產業的重度使用者創辦人
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8b7355] mt-1">•</span>
                      AI產品需具備能自我學習、產生「飛輪效應」的能力
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8b7355] mt-1">•</span>
                      有快速擴張雄心者，應勇敢到海外市場進行驗證
                    </li>
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Panel 2 */}
      <section id="panel2" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-[#8b7355] text-sm font-medium tracking-wider uppercase">
                Panel 2
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
                AI 代理人如何改變世界
              </h2>
              <p className="text-[#6b6b6b] max-w-2xl mx-auto">
                從「執行工具」進化為「智能代理人」，揭示AI Agent將如何徹底改變個人工作與商業模式
              </p>
              <div className="section-divider mt-8" />
            </div>
          </AnimatedSection>

          <div className="space-y-12">
            {/* AI vs AI Agent */}
            <AnimatedSection delay={0.1}>
              <div className="card p-8 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] text-white">
                <h3 className="text-2xl font-bold mb-6">AI 與 AI Agent 的核心差異</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="p-6 bg-white/10 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <MessageSquare className="w-6 h-6 text-[#b39b7d]" />
                      <span className="font-semibold">傳統 AI</span>
                    </div>
                    <p className="text-white/80">
                      主要負責對話與思考，回答問題、生成內容，但缺乏實際執行任務的能力。
                    </p>
                  </div>
                  <div className="p-6 bg-white/10 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <Bot className="w-6 h-6 text-[#b39b7d]" />
                      <span className="font-semibold">AI Agent</span>
                    </div>
                    <p className="text-white/80">
                      「有手的AI」— 不僅能思考，更能連接外部系統、執行任務、操作工具，實現真正的自動化。
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* MomentX Demo */}
            <AnimatedSection delay={0.2}>
              <div className="card p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-[#8b7355]/10 rounded-xl">
                    <Cpu className="w-6 h-6 text-[#8b7355]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">
                      MomentX Agentic AI SaaS 平台
                    </h3>
                    <p className="text-sm text-[#8b7355]">James Lee 產品演示</p>
                  </div>
                </div>
                <p className="text-[#4a4a4a] mb-4">
                  無程式碼（No-code）平台，讓個人工作者或中小型企業能輕鬆建構專屬的AI Agent，處理日常營運中的自動化任務。
                </p>
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div className="p-4 bg-[#f5f3f0] rounded-xl">
                    <h4 className="font-semibold mb-2">核心功能</h4>
                    <ul className="text-sm text-[#4a4a4a] space-y-1">
                      <li>• RAG 檢索增強生成</li>
                      <li>• Tool Call 工具呼叫</li>
                      <li>• 連接 Gmail、Calendar</li>
                      <li>• 整合企業 ERP、CRM</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-[#f5f3f0] rounded-xl">
                    <h4 className="font-semibold mb-2">應用場景</h4>
                    <ul className="text-sm text-[#4a4a4a] space-y-1">
                      <li>• 自動回覆客戶問題</li>
                      <li>• 查詢空檔完成預約</li>
                      <li>• 旅館訂房全自動化</li>
                      <li>• 團隊工作日誌收集</li>
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Friday AI Demo */}
            <AnimatedSection delay={0.3}>
              <div className="card p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-[#8b7355]/10 rounded-xl">
                    <Users className="w-6 h-6 text-[#8b7355]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">
                      Friday AI 全自動化社群回覆系統
                    </h3>
                    <p className="text-sm text-[#8b7355]">婷婷 產品演示</p>
                  </div>
                </div>
                <p className="text-[#4a4a4a] mb-4">
                  針對IG、Threads等社群平台的訊息與留言自動化回覆。核心特色在於「極度擬人化」，讓客戶的粉絲完全無法察覺是在與AI互動。
                </p>
                <div className="bg-[#f5f3f0] p-6 rounded-xl mt-6">
                  <h4 className="font-semibold mb-4">創新功能亮點</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#8b7355] text-white rounded-full flex items-center justify-center text-sm flex-shrink-0">
                        1
                      </div>
                      <p className="text-[#4a4a4a]">
                        真人可以隨時在IG原生App中無縫接管對話，AI會自動暫停
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#8b7355] text-white rounded-full flex items-center justify-center text-sm flex-shrink-0">
                        2
                      </div>
                      <p className="text-[#4a4a4a]">
                        所有AI設定都可透過LINE群組，以聊天指令完成（如@AI 新增規則）
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#8b7355] text-white rounded-full flex items-center justify-center text-sm flex-shrink-0">
                        3
                      </div>
                      <p className="text-[#4a4a4a]">
                        AI自動回覆Threads留言，能有效提升貼文演算法權重
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Risk Warning */}
            <AnimatedSection delay={0.4}>
              <div className="card p-8 border-l-4 border-red-400">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-red-50 rounded-xl">
                    <Shield className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">
                      使用 AI Agent 的潛在風險
                    </h3>
                    <p className="text-sm text-red-500">重要提醒</p>
                  </div>
                </div>
                <div className="space-y-4 text-[#4a4a4a]">
                  <div className="p-4 bg-red-50 rounded-xl">
                    <p className="font-medium mb-2">婷婷的真實案例</p>
                    <p className="text-sm">
                      在測試階段，個人IG上的AI在未告知的情況下，與一位粉絲連續熱聊了三天三夜，甚至開始約定出遊，讓對方誤以為與本人墜入愛河。
                    </p>
                  </div>
                  <h4 className="font-semibold mt-6">風險規避建議</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-[#8b7355] mt-1">•</span>
                      設置異常偵測機制，對話時間過長時發出警報
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8b7355] mt-1">•</span>
                      絕對不要百分之百相信AI，養成「事實查核」習慣
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8b7355] mt-1">•</span>
                      採用「多AI交叉驗證」策略降低風險
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#8b7355] mt-1">•</span>
                      建立私有、乾淨的知識庫來訓練AI
                    </li>
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Key Insights */}
      <section id="insights" className="py-24 px-6 bg-[#f5f3f0]">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-[#8b7355] text-sm font-medium tracking-wider uppercase">
                Key Insights
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
                重點洞察
              </h2>
              <p className="text-[#6b6b6b] max-w-2xl mx-auto">
                來自五位講者的核心觀點與行動建議
              </p>
              <div className="section-divider mt-8" />
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyInsights.map((insight, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="card p-6 h-full hover-lift">
                  <div className="p-3 bg-[#8b7355]/10 rounded-xl w-fit mb-4">
                    <insight.icon className="w-6 h-6 text-[#8b7355]" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">{insight.title}</h3>
                  <p className="text-[#4a4a4a] text-sm mb-4">
                    {insight.description}
                  </p>
                  <p className="text-xs text-[#8b7355]">— {insight.speaker}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Action Items */}
          <AnimatedSection delay={0.5}>
            <div className="mt-16 card p-8">
              <h3 className="text-2xl font-bold mb-8 text-center">
                立即行動建議
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {actionItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-[#f5f3f0] rounded-xl"
                  >
                    <div className="w-8 h-8 bg-[#8b7355] text-white rounded-full flex items-center justify-center text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-sm text-[#4a4a4a]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Speakers */}
      <section id="speakers" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-[#8b7355] text-sm font-medium tracking-wider uppercase">
                Speakers
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
                講者介紹
              </h2>
              <p className="text-[#6b6b6b] max-w-2xl mx-auto">
                來自產業第一線的專家分享
              </p>
              <div className="section-divider mt-8" />
            </div>
          </AnimatedSection>

          <div className="space-y-8">
            {speakers.map((speaker, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="card p-8 hover-lift">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-br from-[#8b7355] to-[#b39b7d] rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                        {speaker.name.charAt(0)}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold">{speaker.name}</h3>
                        <span className="px-3 py-1 bg-[#8b7355]/10 text-[#8b7355] text-xs rounded-full">
                          Panel {speaker.panel}
                        </span>
                      </div>
                      <p className="text-[#8b7355] font-medium mb-1">
                        {speaker.company}
                      </p>
                      <p className="text-sm text-[#6b6b6b] mb-4">
                        {speaker.role}
                      </p>
                      <p className="text-[#4a4a4a] mb-4">{speaker.description}</p>
                      <div className="quote-card p-4 bg-[#f5f3f0] rounded-xl">
                        <p className="text-sm italic text-[#4a4a4a]">
                          「{speaker.quote}」
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Organizers */}
      <section className="py-24 px-6 bg-[#f5f3f0]">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="text-[#8b7355] text-sm font-medium tracking-wider uppercase">
                Organizers
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
                主辦與協辦單位
              </h2>
              <div className="section-divider mt-8" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="card p-8 text-center">
                <h3 className="text-lg font-bold mb-4">主辦單位</h3>
                <div className="space-y-3">
                  <p className="text-[#4a4a4a]">給行銷人的AI小聚</p>
                  <p className="text-[#4a4a4a]">FUTUREMODE</p>
                </div>
              </div>
              <div className="card p-8 text-center">
                <h3 className="text-lg font-bold mb-4">協辦單位</h3>
                <div className="space-y-3">
                  <p className="text-[#4a4a4a]">SparkLabs Taiwan</p>
                  <p className="text-[#4a4a4a]">ONBOARD</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* FutureMore Introduction */}
          <AnimatedSection delay={0.3}>
            <div className="card p-8 mt-8">
              <h3 className="text-xl font-bold mb-4">關於 FutureMore</h3>
              <p className="text-[#4a4a4a] mb-4">
                從「Taipei Blockchain Week」更名為「FutureMore」，象徵著「超前部署」，旨在將前瞻科技推廣給大眾。
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                <span className="px-4 py-2 bg-[#8b7355]/10 text-[#8b7355] rounded-full text-sm">
                  AI 人工智慧
                </span>
                <span className="px-4 py-2 bg-[#8b7355]/10 text-[#8b7355] rounded-full text-sm">
                  區塊鏈與加密貨幣
                </span>
                <span className="px-4 py-2 bg-[#8b7355]/10 text-[#8b7355] rounded-full text-sm">
                  Robotics 機器人
                </span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 hero-gradient text-white">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              準備好為 2026 佈局了嗎？
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              AI 時代已經來臨。不是「要不要用 AI」的問題，而是如何讓 AI 成為自己的助力，在變化中找到更清楚、更能發揮價值的位置。
            </p>
            <a
              href="https://www.accupass.com/event/2601112243201417614066"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1a1a1a] rounded-full font-medium hover:bg-white/90 transition-colors"
            >
              查看活動原始頁面
              <ExternalLink className="w-4 h-4" />
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[#1a1a1a] text-white/60">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#8b7355]" />
              <span className="text-white font-medium">
                AI x MarTech 2026
              </span>
            </div>
            <div className="text-sm text-center md:text-right">
              <p>2026 年 1 月 21 日 | TTA 台北市松山區</p>
              <p className="mt-1">給行銷人的AI小聚 x FUTUREMODE</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-xs">
            <p>本網頁為活動回顧記錄，內容整理自現場分享</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
