import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Sparkles,
  Calendar,
  Clock,
  CheckCircle2,
  Upload,
  Copy,
  Download,
  Search,
  ChevronRight,
  ChevronLeft,
  Star,
  Heart,
  Briefcase,
  ShieldCheck,
  User,
  Menu,
  X,
  Eye,
  Sun,
  Moon,
  Flame,
  Droplets,
  Wind,
  Coins,
  Phone,
  Mail,
  Send,
  BookOpen,
  Compass,
  Award,
  AlertCircle,
  FileText,
  Lock,
  Unlock,
  Plus,
  Edit3,
  Trash2,
  Check
} from 'lucide-react';

// ============================================================================
// 1. BRAND LOGO & BUTTERFLY MOSAIC AVATAR (MATCHING UPLOADED LOGO)
// ============================================================================
const BriannaButterflyAvatar = React.memo(({ size = 64, showScript = false, darkBg = false }) => {
  const butterflies = [
    // Dense left wing cluster (terracotta, blush pink, dusty mauve, cream)
    { x: 24, y: 28, s: 0.72, r: -28, c: '#A37250' },
    { x: 35, y: 24, s: 0.62, r: -15, c: '#C6A79E' },
    { x: 46, y: 31, s: 0.58, r: -10, c: '#A37250' },
    { x: 29, y: 40, s: 0.78, r: -22, c: '#D6A3A6' },
    { x: 41, y: 42, s: 0.85, r: -12, c: '#B88D78' },
    { x: 52, y: 45, s: 0.68, r: -8, c: '#D6A3A6' },
    { x: 31, y: 53, s: 0.92, r: -18, c: '#D6A3A6' },
    { x: 44, y: 54, s: 0.88, r: -5, c: '#A37250' },
    { x: 55, y: 55, s: 0.74, r: 4, c: '#C6A79E' },
    { x: 35, y: 66, s: 0.82, r: -14, c: '#C6A79E' },
    { x: 47, y: 67, s: 0.78, r: -6, c: '#D6A3A6' },
    { x: 39, y: 78, s: 0.88, r: -10, c: '#B88D78' },
    { x: 49, y: 79, s: 0.76, r: 5, c: '#D6A3A6' },
    { x: 43, y: 89, s: 0.95, r: -8, c: '#A37250' },
    { x: 52, y: 88, s: 0.64, r: 10, c: '#C6A79E' },
    // Center body & right wing dissolving upward-right
    { x: 60, y: 58, s: 0.75, r: 12, c: '#A37250' },
    { x: 66, y: 49, s: 0.88, r: 18, c: '#D6A3A6' },
    { x: 74, y: 42, s: 0.68, r: 22, c: '#C6A79E' },
    { x: 82, y: 34, s: 0.56, r: 26, c: '#A37250' },
    { x: 90, y: 26, s: 0.42, r: 30, c: '#D6A3A6' },
    { x: 96, y: 19, s: 0.32, r: 34, c: '#C6A79E' },
    { x: 72, y: 59, s: 0.78, r: 16, c: '#B88D78' },
    { x: 81, y: 54, s: 0.58, r: 24, c: '#D6A3A6' },
    { x: 89, y: 46, s: 0.44, r: 28, c: '#C6A79E' },
    { x: 68, y: 71, s: 0.72, r: 14, c: '#A37250' },
    { x: 77, y: 69, s: 0.54, r: 20, c: '#D6A3A6' },
    { x: 86, y: 63, s: 0.42, r: 26, c: '#C6A79E' },
    { x: 93, y: 56, s: 0.32, r: 32, c: '#A37250' },
    { x: 73, y: 82, s: 0.56, r: 18, c: '#C6A79E' },
    { x: 82, y: 79, s: 0.42, r: 24, c: '#D6A3A6' },
    { x: 89, y: 73, s: 0.30, r: 30, c: '#B88D78' }
  ];

  return (
    <div className="inline-flex flex-col items-center select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 115"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* Subtle antennae */}
        <path
          d="M57 46 C53 37, 49 34, 46 33"
          stroke={darkBg ? '#E6B89C' : '#A37250'}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="1.5 2.5"
        />
        <path
          d="M61 46 C64 37, 68 34, 71 33"
          stroke={darkBg ? '#E6B89C' : '#A37250'}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="1.5 2.5"
        />
        {butterflies.map((b, idx) => (
          <g
            key={idx}
            transform={`translate(${b.x}, ${b.y}) rotate(${b.r}) scale(${b.s})`}
          >
            {/* Upper & lower butterfly wings */}
            <path
              d="M0 0 C-5 -7, -13 -8, -12 -1 C-11 3, -5 4, 0 2 C-6 4, -10 9, -6 12 C-3 14, -1 8, 0 3 Z"
              fill={b.c}
              fillOpacity="0.92"
            />
            <path
              d="M0 0 C5 -7, 13 -8, 12 -1 C11 3, 5 4, 0 2 C6 4, 10 9, 6 12 C3 14, 1 8, 0 3 Z"
              fill={b.c}
              fillOpacity="0.92"
            />
          </g>
        ))}
      </svg>
      {showScript && (
        <span
          className={`font-script -mt-2 text-2xl sm:text-3xl tracking-wide ${
            darkBg ? 'text-[#E6B89C]' : 'text-[#9C6B49]'
          }`}
        >
          Brianna tarot
        </span>
      )}
    </div>
  );
});

// ============================================================================
// 2. EXACT SERVICES, PRICING (VND), REVIEWS & SPREAD CONFIGURATIONS
// ============================================================================
const INITIAL_SERVICES = [
  // A. INDIVIDUAL QUESTIONS
  {
    id: 'q-yesno',
    group: 'individual',
    questionCount: 1,
    durationMinutes: null,
    popular: false,
    active: true,
    nameVi: '1 Câu Hỏi Yes / No',
    nameEn: '1 Yes / No Question',
    price: 15000,
    descVi: 'Giải đáp nhanh, rõ ràng định hướng Có hoặc Không kèm thông điệp cốt lõi.',
    descEn: 'Quick, clear Yes or No clarity paired with core guidance from the cards.',
    detailsVi: ['Trả lời 1 câu hỏi Yes/No cụ thể', 'Gửi ảnh trải bài + lời giải chi tiết', 'Phản hồi trong 2–6 giờ'],
    detailsEn: ['1 focused Yes/No question', 'Photo of spread + clear explanation', 'Delivered within 2–6 hours']
  },
  {
    id: 'q-1',
    group: 'individual',
    questionCount: 1,
    durationMinutes: null,
    popular: false,
    active: true,
    nameVi: '1 Câu Hỏi Lẻ Chuyên Sâu',
    nameEn: '1 Individual Question',
    price: 30000,
    descVi: 'Phân tích sâu 1 vấn đề bạn đang băn khoăn trong tình cảm, học tập hoặc công việc.',
    descEn: 'In-depth breakdown of 1 pressing question in love, studies, or career.',
    detailsVi: ['1 câu hỏi tự chọn chi tiết', 'Trải 3–5 lá bài phân tích đa chiều', 'Lời khuyên hành động thực tế'],
    detailsEn: ['1 custom detailed question', '3–5 card multi-angle spread', 'Actionable advice included']
  },
  {
    id: 'q-2',
    group: 'individual',
    questionCount: 2,
    durationMinutes: null,
    popular: true,
    active: true,
    nameVi: '2 Câu Hỏi Lẻ Chuyên Sâu',
    nameEn: '2 Individual Questions',
    price: 60000,
    descVi: 'Kết nối 2 khía cạnh liên quan để nhìn rõ bức tranh toàn cảnh và hướng đi sắp tới.',
    descEn: 'Connect two related questions to see the bigger picture and next steps.',
    detailsVi: ['2 câu hỏi tự chọn', 'Chụp ảnh từng trải bài rõ nét', 'Giải đáp thắc mắc sau trải bài'],
    detailsEn: ['2 custom questions', 'Clear photos of each spread', 'Follow-up clarification included']
  },
  {
    id: 'q-3',
    group: 'individual',
    questionCount: 3,
    durationMinutes: null,
    popular: false,
    active: true,
    nameVi: '3 Câu Hỏi Lẻ Chuyên Sâu',
    nameEn: '3 Individual Questions',
    price: 89000,
    descVi: 'Gói tiết kiệm cho 3 câu hỏi cùng lúc, đào sâu nguyên nhân – diễn biến – kết quả.',
    descEn: 'Value bundle for 3 questions exploring root causes, dynamics, and outcomes.',
    detailsVi: ['3 câu hỏi tự chọn bất kỳ', 'Luận giải chi tiết từng lá bài', 'Ưu tiên trả bài sớm'],
    detailsEn: ['Any 3 custom questions', 'Detailed card-by-card reading', 'Priority reading queue']
  },

  // B. TIME-BASED PACKAGES
  {
    id: 'time-15',
    group: 'time',
    questionCount: null,
    durationMinutes: 15,
    popular: false,
    active: true,
    nameVi: 'Gói Trải Bài Theo Giờ – 15 Phút',
    nameEn: 'Time-Based Session – 15 Minutes',
    price: 99000,
    descVi: 'Tư vấn trực tiếp 1:1 qua Zalo/Call, hỏi không giới hạn câu hỏi trong 15 phút.',
    descEn: 'Live 1:1 chat/call consultation with unlimited questions within 15 minutes.',
    detailsVi: ['15 phút tương tác trực tiếp 1:1', 'Không giới hạn số lượng câu hỏi', 'Đặt lịch khung giờ linh hoạt'],
    detailsEn: ['15 mins live 1:1 session', 'Unlimited questions during session', 'Flexible time-slot booking']
  },
  {
    id: 'time-30',
    group: 'time',
    questionCount: null,
    durationMinutes: 30,
    popular: true,
    active: true,
    nameVi: 'Gói Trải Bài Theo Giờ – 30 Phút',
    nameEn: 'Time-Based Session – 30 Minutes',
    price: 169000,
    descVi: 'Phiên trò chuyện & trải bài sâu sắc 30 phút cho những nút thắt cần gỡ rối toàn diện.',
    descEn: 'Deep 30-minute live Tarot reading & guidance to untangle complex crossroads.',
    detailsVi: ['30 phút trải bài & tâm sự 1:1', 'Kết hợp nhiều trải bài chuyên sâu', 'Tặng kèm thông điệp Oracle cuối buổi'],
    detailsEn: ['30 mins live 1:1 reading & guidance', 'Multiple tailored spreads', 'Bonus Oracle closing message']
  },
  {
    id: 'time-50',
    group: 'time',
    questionCount: null,
    durationMinutes: 50,
    popular: false,
    active: true,
    nameVi: 'Gói Trải Bài Theo Giờ – 50 Phút',
    nameEn: 'Time-Based Session – 50 Minutes',
    price: 275000,
    descVi: 'Phiên chuyên sâu toàn diện 50 phút: Tình cảm, Sự nghiệp, Định hướng & Chữa lành.',
    descEn: 'Comprehensive 50-minute deep-dive across Love, Career, Life Path & Healing.',
    detailsVi: ['50 phút đồng hành trọn vẹn 1:1', 'Xem tổng quan nhiều lĩnh vực', 'Lưu lại tóm tắt lời khuyên sau buổi'],
    detailsEn: ['50 mins full 1:1 guidance', 'Multi-area life overview', 'Written summary after session']
  },

  // C. SPECIAL TOPIC PACKAGES – 130,000 VND EACH
  {
    id: 'sp-nyc',
    group: 'special-love',
    questionCount: null,
    durationMinutes: null,
    popular: false,
    active: true,
    nameVi: 'Chủ Đề: Người Yêu Cũ (NYC)',
    nameEn: 'Special Topic: Ex-Partner (NYC)',
    price: 130000,
    descVi: 'Suy nghĩ hiện tại của người cũ, lý do chia tay thực sự và khả năng quay lại.',
    descEn: 'Their current feelings, true unspoken reasons behind the breakup, and reconciliation potential.',
    detailsVi: ['Cảm xúc & suy nghĩ hiện tại của NYC', 'Nút thắt chưa được hóa giải', 'Khả năng kết nối lại & lời khuyên'],
    detailsEn: ['Ex-partner’s current feelings', 'Unresolved emotional blocks', 'Reconnection outlook & advice']
  },
  {
    id: 'sp-love',
    group: 'special-love',
    questionCount: null,
    durationMinutes: null,
    popular: true,
    active: true,
    nameVi: 'Chủ Đề: Tình Yêu & Mối Quan Hệ',
    nameEn: 'Special Topic: Love & Relationships',
    price: 130000,
    descVi: 'Đọc vị năng lượng tình cảm hiện tại, mức độ chân thành và diễn biến 3 tháng tới.',
    descEn: 'Read current romantic energy, sincerity, and how your connection unfolds over 3 months.',
    detailsVi: ['Cảm xúc thật sự của đối phương', 'Điểm mạnh & thử thách của hai bạn', 'Diễn biến tình cảm 3 tháng tới'],
    detailsEn: ['Partner’s genuine feelings', 'Relationship strengths & lessons', '3-month relationship forecast']
  },
  {
    id: 'sp-situationship',
    group: 'special-love',
    questionCount: null,
    durationMinutes: null,
    popular: false,
    active: true,
    nameVi: 'Chủ Đề: Mối Quan Hệ Mập Mờ / Situationship',
    nameEn: 'Special Topic: Complicated / Situationship',
    price: 130000,
    descVi: 'Làm rõ vị trí của bạn trong lòng họ, lý do chưa tiến xa và hướng đi tốt nhất cho bạn.',
    descEn: 'Clarify where you truly stand, why things feel stuck, and your healthiest next move.',
    detailsVi: ['Họ đang xem mối quan hệ này là gì?', 'Rào cản khiến cả hai chưa chính thức', 'Nên tiếp tục chờ đợi hay bước tiếp?'],
    detailsEn: ['How they truly view this bond', 'What holds them back from commitment', 'Whether to stay or move forward']
  },
  {
    id: 'sp-study',
    group: 'special-life',
    questionCount: null,
    durationMinutes: null,
    popular: false,
    active: true,
    nameVi: 'Chủ Đề: Học Tập & Thi Cử',
    nameEn: 'Special Topic: Education & Studying',
    price: 130000,
    descVi: 'Đánh giá năng lượng học tập, kỳ thi sắp tới, phương pháp cải thiện và cơ hội học bổng/du học.',
    descEn: 'Assess academic momentum, upcoming exams, study blocks, and scholarship opportunities.',
    detailsVi: ['Năng lượng học tập & thi cử hiện tại', 'Điểm cần khắc phục để bứt phá', 'Dự báo kết quả & lời khuyên'],
    detailsEn: ['Current academic & exam energy', 'Key habits to improve results', 'Outcome outlook & guidance']
  },
  {
    id: 'sp-friendship',
    group: 'special-life',
    questionCount: null,
    durationMinutes: null,
    popular: false,
    active: true,
    nameVi: 'Chủ Đề: Tình Bạn & Kết Nối Xã Hội',
    nameEn: 'Special Topic: Friendship & Social Bonds',
    price: 130000,
    descVi: 'Thấu hiểu mâu thuẫn bạn bè, sự chân thành trong các mối quan hệ xung quanh bạn.',
    descEn: 'Understand misunderstandings in friendships and discern genuine support around you.',
    detailsVi: ['Năng lượng thực sự giữa bạn và người ấy', 'Nguyên nhân hiểu lầm / xa cách', 'Cách ứng xử hài hòa & bảo vệ năng lượng'],
    detailsEn: ['True dynamic between you two', 'Root of distance or conflict', 'Healthy boundaries & resolution']
  },
  {
    id: 'sp-career',
    group: 'special-life',
    questionCount: null,
    durationMinutes: null,
    popular: true,
    active: true,
    nameVi: 'Chủ Đề: Công Việc & Sự Nghiệp',
    nameEn: 'Special Topic: Career & Work',
    price: 130000,
    descVi: 'Định hướng công việc, cơ hội nhảy việc, thăng tiến, môi trường làm việc và tài chính.',
    descEn: 'Career direction, job switch timing, promotion potential, workplace energy, and finances.',
    detailsVi: ['Tổng quan công việc hiện tại', 'Cơ hội mới / thời điểm chuyển việc', 'Lời khuyên phát triển sự nghiệp'],
    detailsEn: ['Current job & workplace overview', 'New opportunities & timing', 'Strategic career advice']
  }
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Minh Thư (22t, TP.HCM)',
    service: 'Chủ Đề: Mối Quan Hệ Mập Mờ',
    rating: 5,
    commentVi:
      'Chị Brianna đọc vị đúng từng chi tiết nhỏ luôn ạ, nhẹ nhàng chữa lành chứ không hề phán xét. Đúng 2 tuần sau bạn ấy chủ động nói chuyện rõ ràng y như trải bài.',
    commentEn:
      'Brianna picked up every subtle detail with such warmth and zero judgment. Two weeks later, he initiated the exact honest conversation the cards predicted.'
  },
  {
    id: 'rev-2',
    name: 'Hoàng Nam (24t, Hà Nội)',
    service: 'Gói 30 Phút Chuyên Sâu',
    rating: 5,
    commentVi:
      'Mình book gói 30 phút hỏi về nhảy việc. Trải bài chỉ ra đúng điểm mình đang tự ti và khuyên thời điểm tháng sau nộp CV, giờ mình đã pass offer rồi!',
    commentEn:
      'Booked the 30-minute session about switching jobs. The reading pinpointed my self-doubt and advised applying the following month—I just signed my offer!'
  },
  {
    id: 'rev-3',
    name: 'Khánh Linh (20t, Đà Nẵng)',
    service: '2 Câu Hỏi Lẻ Chuyên Sâu',
    rating: 5,
    commentVi:
      'Giao diện web xinh xỉu, đặt lịch chuyển khoản VietQR cực nhanh. Lời giải gửi về dài và có tâm lắm, đọc xong thấy nhẹ lòng hẳn.',
    commentEn:
      'Such a soothing aesthetic website and effortless VietQR booking. The written reading was super thoughtful and lifted a huge weight off my chest.'
  }
];

const SPREAD_TYPES = [
  {
    id: 'one',
    count: 1,
    nameVi: '1 Lá – Thông Điệp Hôm Nay',
    nameEn: 'One Card – Daily Guidance',
    descVi: 'Rút 1 lá bài cốt lõi trả lời nhanh năng lượng hiện tại hoặc câu hỏi trọng tâm.',
    descEn: 'Draw 1 focused card for instant clarity on your current energy or question.',
    positionsVi: ['Thông Điệp Cốt Lõi'],
    positionsEn: ['Core Guidance']
  },
  {
    id: 'three',
    count: 3,
    nameVi: '3 Lá – Quá Khứ • Hiện Tại • Tương Lai',
    nameEn: 'Three Cards – Past • Present • Future',
    descVi: 'Nhìn rõ dòng chảy sự việc từ nguyên nhân gốc rễ đến kết quả sắp tới.',
    descEn: 'Trace how past roots shape your present moment and unfolding outcome.',
    positionsVi: ['Quá Khứ / Gốc Rễ', 'Hiện Tại / Năng Lượng Chính', 'Tương Lai / Hướng Đi'],
    positionsEn: ['Past / Root', 'Present / Current Energy', 'Future / Outcome']
  },
  {
    id: 'love',
    count: 5,
    nameVi: '5 Lá – Trải Bài Tình Cảm Chuyên Sâu',
    nameEn: 'Five Cards – Love & Connection Spread',
    descVi: 'Khám phá cảm xúc của bạn, cảm xúc đối phương, sợi dây kết nối và tương lai hai người.',
    descEn: 'Explore your heart, their feelings, your shared bond, obstacles, and future path.',
    positionsVi: [
      'Năng Lượng Của Bạn',
      'Cảm Xúc Đối Phương',
      'Sợi Dây Kết Nối',
      'Thử Thách / Rào Cản',
      'Triển Vọng Sắp Tới'
    ],
    positionsEn: ['Your Energy', 'Their Feelings', 'Shared Bond', 'Challenge / Block', 'Future Outlook']
  },
  {
    id: 'career',
    count: 4,
    nameVi: '4 Lá – Công Việc & Học Tập',
    nameEn: 'Four Cards – Career & Study Spread',
    descVi: 'Đánh giá thế mạnh, thử thách, cơ hội bất ngờ và lời khuyên hành động.',
    descEn: 'Evaluate your strengths, current obstacles, hidden opportunities, and next step.',
    positionsVi: ['Vị Thế Hiện Tại', 'Thử Thách Cần Vượt Qua', 'Cơ Hội Tiềm Ẩn', 'Lời Khuyên Hành Động'],
    positionsEn: ['Current Standing', 'Obstacle to Overcome', 'Hidden Opportunity', 'Actionable Advice']
  },
  {
    id: 'celtic',
    count: 10,
    nameVi: '10 Lá – Celtic Cross Toàn Diện',
    nameEn: 'Ten Cards – Celtic Cross Spread',
    descVi: 'Trải bài cổ điển 10 lá phân tích sâu toàn bộ bức tranh nội tâm và ngoại cảnh.',
    descEn: 'Classic 10-card spread illuminating inner subconscious drivers and external outcomes.',
    positionsVi: [
      '1. Hiện Tại',
      '2. Thử Thách Đan Chéo',
      '3. Nền Tảng / Tiềm Thức',
      '4. Quá Khứ Gần',
      '5. Mục Tiêu / Ý Thức',
      '6. Tương Lai Gần',
      '7. Thái Độ Của Bạn',
      '8. Môi Trường Xung Quanh',
      '9. Hy Vọng & Lo Âu',
      '10. Kết Quả Tổng Quan'
    ],
    positionsEn: [
      '1. Present',
      '2. Challenge',
      '3. Subconscious',
      '4. Recent Past',
      '5. Conscious Goal',
      '6. Near Future',
      '7. Your Attitude',
      '8. Environment',
      '9. Hopes & Fears',
      '10. Final Outcome'
    ]
  }
];

const ORDER_STATUS_META = {
  PENDING_PAYMENT: {
    vi: 'Chờ thanh toán',
    en: 'PENDING PAYMENT',
    color: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
  },
  PAYMENT_UNDER_REVIEW: {
    vi: 'Đang xác minh bill',
    en: 'PAYMENT UNDER REVIEW',
    color: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30'
  },
  PAID: {
    vi: 'Đã thanh toán',
    en: 'PAID',
    color: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
  },
  CONFIRMED: {
    vi: 'Đã xác nhận lịch',
    en: 'CONFIRMED',
    color: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30'
  },
  IN_PROGRESS: {
    vi: 'Reader đang trải bài',
    en: 'IN PROGRESS',
    color: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30'
  },
  COMPLETED: {
    vi: 'Đã trả kết quả',
    en: 'COMPLETED',
    color: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
  },
  CANCELLED: {
    vi: 'Đã hủy',
    en: 'CANCELLED',
    color: 'bg-stone-500/15 text-stone-600 border-stone-500/30'
  },
  REFUNDED: {
    vi: 'Đã hoàn tiền',
    en: 'REFUNDED',
    color: 'bg-orange-500/15 text-orange-700 border-orange-500/30'
  }
};

// ============================================================================
// 3. COMPLETE 78 RIDER-WAITE-SMITH TAROT DECK (22 MAJOR + 56 MINOR ARCANA)
// ============================================================================
const MAJOR_ARCANA_DATA = [
  {
    id: 0,
    num: '0',
    code: 'ar00',
    wiki: 'RWS_Tarot_00_Fool.jpg',
    en: 'The Fool',
    vi: 'Chàng Khờ',
    keyEn: 'New beginnings, leap of faith, innocence',
    keyVi: 'Khởi đầu mới, niềm tin vô tư, bước nhảy dũng cảm',
    upVi: 'Một hành trình hoàn toàn mới đang mở ra trước mắt bạn với tinh thần tự do, tò mò và tràn đầy niềm tin vào vũ trụ.',
    upEn: 'A fresh chapter beckons with pure curiosity, freedom, and fearless trust in the universe.',
    revVi: 'Sự bốc đồng, thiếu chuẩn bị kỹ lưỡng hoặc nỗi sợ hãi khiến bạn chần chừ trước cơ hội mới.',
    revEn: 'Recklessness, lack of planning, or hesitation holding you back from a fresh start.',
    loveVi: 'Tình cảm đến tự nhiên, hồn nhiên; hãy mở lòng đón nhận trải nghiệm mới nhưng đừng vội vàng cam kết khi chưa hiểu rõ.',
    loveEn: 'Spontaneous, lighthearted romance; stay open to new connections while keeping grounded.',
    careerVi: 'Cơ hội thử sức ở lĩnh vực mới, dự án sáng tạo hoặc khởi đầu công việc đầy hứng khởi.',
    careerEn: 'Exciting chance to explore a new role, creative venture, or fresh career path.'
  },
  {
    id: 1,
    num: 'I',
    code: 'ar01',
    wiki: 'RWS_Tarot_01_Magician.jpg',
    en: 'The Magician',
    vi: 'Nhà Ảo Thuật',
    keyEn: 'Manifestation, willpower, skill, action',
    keyVi: 'Kiến tạo, ý chí mạnh mẽ, tài năng, hành động',
    upVi: 'Bạn đang nắm trong tay đầy đủ công cụ, trí tuệ và nguồn lực để biến ý tưởng thành hiện thực.',
    upEn: 'You possess every tool, skill, and spark of willpower needed to turn vision into reality.',
    revVi: 'Năng lượng bị phân tán, thiếu tự tin vào năng lực bản thân hoặc sự thiếu minh bạch trong giao tiếp.',
    revEn: 'Scattered focus, self-doubt, or misleading intentions blocking progress.',
    loveVi: 'Sức hút cá nhân mạnh mẽ; chủ động giao tiếp chân thành sẽ tạo bước tiến rõ rệt.',
    loveEn: 'Magnetic personal charm; proactive, authentic communication sparks real momentum.',
    careerVi: 'Thời điểm vàng để khởi động dự án, thuyết trình ý tưởng và khẳng định năng lực.',
    careerEn: 'Prime moment to launch initiatives, pitch ideas, and showcase your mastery.'
  },
  {
    id: 2,
    num: 'II',
    code: 'ar02',
    wiki: 'RWS_Tarot_02_High_Priestess.jpg',
    en: 'The High Priestess',
    vi: 'Nữ Tư Tế Tối Cao',
    keyEn: 'Intuition, inner wisdom, mystery, stillness',
    keyVi: 'Trực giác sâu sắc, trí tuệ nội tâm, tĩnh lặng',
    upVi: 'Hãy lắng nghe tiếng nói bên trong thay vì vội vã hành động. Câu trả lời bạn tìm kiếm đã nằm sẵn trong trực giác.',
    upEn: 'Turn inward and trust your intuition rather than rushing; the answers already live within you.',
    revVi: 'Bạn đang phớt lờ cảm nhận thật của mình hoặc bị nhiễu bởi quá nhiều lời khuyên bên ngoài.',
    revEn: 'Ignoring your inner voice or letting outside noise cloud your intuition.',
    loveVi: 'Mối quan hệ mang chiều sâu tinh thần; hãy quan sát tinh tế thay vì ép buộc câu trả lời ngay lập tức.',
    loveEn: 'Deep soulful connection; observe quietly and let emotional truth reveal itself naturally.',
    careerVi: 'Cần nghiên cứu kỹ lưỡng, giữ kín kế hoạch cho đến khi thời điểm chín muồi.',
    careerEn: 'Research carefully and keep strategic plans close until the timing ripens.'
  },
  {
    id: 3,
    num: 'III',
    code: 'ar03',
    wiki: 'RWS_Tarot_03_Empress.jpg',
    en: 'The Empress',
    vi: 'Nữ Hoàng',
    keyEn: 'Abundance, nurturing, beauty, creativity',
    keyVi: 'Trù phú, yêu thương, sáng tạo, nuôi dưỡng',
    upVi: 'Nguồn năng lượng dịu dàng, sung túc và sáng tạo bao bọc lấy bạn. Mọi thứ bạn chăm chút bằng tình yêu đều đơm hoa kết trái.',
    upEn: 'Warmth, abundance, and creative fertility surround you; whatever you nurture blossoms.',
    revVi: 'Cần chăm sóc lại bản thân nhiều hơn, tránh cho đi quá mức mà quên mất nhu cầu cảm xúc của chính mình.',
    revEn: 'Creative block or neglecting self-care while over-giving to others.',
    loveVi: 'Tình yêu ấm áp, ngọt ngào, được trân trọng và có tiềm năng gắn bó lâu dài.',
    loveEn: 'Affectionate, nurturing romance filled with emotional warmth and security.',
    careerVi: 'Ý tưởng sáng tạo thăng hoa, tài chính khởi sắc và môi trường làm việc hài hòa.',
    careerEn: 'Creative projects flourish alongside steady financial growth and harmony.'
  },
  {
    id: 4,
    num: 'IV',
    code: 'ar04',
    wiki: 'RWS_Tarot_04_Emperor.jpg',
    en: 'The Emperor',
    vi: 'Hoàng Đế',
    keyEn: 'Structure, stability, leadership, boundaries',
    keyVi: 'Kỷ luật, vững vàng, lãnh đạo, ranh giới rõ ràng',
    upVi: 'Sự ổn định, tư duy logic và kỷ luật giúp bạn xây dựng nền tảng vững chắc cho tương lai.',
    upEn: 'Structure, discipline, and clear leadership empower you to build lasting stability.',
    revVi: 'Sự cứng nhắc, kiểm soát quá mức hoặc thiếu kế hoạch rõ ràng gây áp lực.',
    revEn: 'Rigidity, over-control, or lack of structure creating unnecessary tension.',
    loveVi: 'Mối quan hệ đề cao sự nghiêm túc, che chở và trách nhiệm, đôi khi hơi khô khan trong cách thể hiện.',
    loveEn: 'Serious, protective partnership grounded in loyalty, though less overtly expressive.',
    careerVi: 'Khẳng định vị thế vững chắc, quản lý tốt mục tiêu và nhận được sự tin tưởng.',
    careerEn: 'Strong authority, organized execution, and earned respect in your field.'
  },
  {
    id: 5,
    num: 'V',
    code: 'ar05',
    wiki: 'RWS_Tarot_05_Hierophant.jpg',
    en: 'The Hierophant',
    vi: 'Giáo Hoàng',
    keyEn: 'Tradition, mentorship, wisdom, commitment',
    keyVi: 'Truyền thống, người dẫn dắt, học hỏi, cam kết',
    upVi: 'Bạn nhận được sự chỉ dẫn quý giá từ người có kinh nghiệm hoặc tìm thấy giá trị bền vững qua việc học hỏi nghiêm túc.',
    upEn: 'Valuable guidance from a mentor, shared values, or structured learning supports your path.',
    revVi: 'Khát khao phá vỡ khuôn mẫu cũ, tự tìm con đường riêng phù hợp với bản sắc cá nhân.',
    revEn: 'Breaking away from convention to forge your own authentic beliefs and path.',
    loveVi: 'Mối quan hệ nghiêm túc, hướng đến sự gắn kết chính thức và được gia đình/bạn bè ủng hộ.',
    loveEn: 'Committed, traditional partnership aligned with long-term values.',
    careerVi: 'Học thêm kỹ năng chuyên môn, làm việc theo quy trình chuẩn hoặc gặp quý nhân hướng dẫn.',
    careerEn: 'Mentorship, formal training, or thriving within an established organization.'
  },
  {
    id: 6,
    num: 'VI',
    code: 'ar06',
    wiki: 'RWS_Tarot_06_Lovers.jpg',
    en: 'The Lovers',
    vi: 'Tình Nhân',
    keyEn: 'Harmony, soulful connection, meaningful choice',
    keyVi: 'Hòa hợp, kết nối sâu sắc, lựa chọn từ trái tim',
    upVi: 'Sự đồng điệu sâu sắc giữa hai tâm hồn và một lựa chọn quan trọng đòi hỏi bạn lắng nghe tiếng gọi chân thật của trái tim.',
    upEn: 'Deep heart-centered harmony and an important choice aligned with your truest values.',
    revVi: 'Sự lệch nhịp trong giao tiếp, do dự trước ngã rẽ hoặc cần yêu thương bản thân trước tiên.',
    revEn: 'Disharmony, indecision at a crossroads, or needing inner self-alignment first.',
    loveVi: 'Tình cảm song phương chân thành, thu hút mạnh mẽ và sự thấu hiểu lẫn nhau.',
    loveEn: 'Mutual attraction, deep emotional resonance, and heartfelt commitment.',
    careerVi: 'Hợp tác ăn ý với đồng nghiệp/đối tác hoặc đứng trước lựa chọn công việc đúng đam mê.',
    careerEn: 'Harmonious collaboration or choosing a career path aligned with your passion.'
  },
  {
    id: 7,
    num: 'VII',
    code: 'ar07',
    wiki: 'RWS_Tarot_07_Chariot.jpg',
    en: 'The Chariot',
    vi: 'Cỗ Xe Chiến Thắng',
    keyEn: 'Determination, momentum, victory, focus',
    keyVi: 'Quyết tâm, bứt phá, chiến thắng, tập trung',
    upVi: 'Bằng sự tập trung cao độ và ý chí kiên định, bạn sẽ vượt qua trở ngại và tiến thẳng tới mục tiêu.',
    upEn: 'Focused determination and self-mastery propel you past obstacles toward victory.',
    revVi: 'Cảm giác mất phương hướng tạm thời hoặc nóng vội; hãy hít thở sâu và điều chỉnh lại nhịp độ.',
    revEn: 'Feeling pulled in opposite directions; pause to regain inner balance and focus.',
    loveVi: 'Chủ động tiến tới, vượt qua khoảng cách địa lý hoặc rào cản tâm lý để đến bên nhau.',
    loveEn: 'Taking bold initiative to overcome distance or emotional barriers together.',
    careerVi: 'Bứt phá mạnh mẽ, hoàn thành xuất sắc mục tiêu và đạt thành tích đáng tự hào.',
    careerEn: 'Rapid career momentum, triumph over competition, and clear achievement.'
  },
  {
    id: 8,
    num: 'VIII',
    code: 'ar08',
    wiki: 'RWS_Tarot_08_Strength.jpg',
    en: 'Strength',
    vi: 'Sức Mạnh Nội Tâm',
    keyEn: 'Gentle courage, patience, compassion, resilience',
    keyVi: 'Bản lĩnh dịu dàng, kiên nhẫn, bao dung, bền bỉ',
    upVi: 'Sức mạnh lớn nhất của bạn nằm ở sự điềm tĩnh, lòng trắc ẩn và khả năng làm chủ cảm xúc một cách dịu dàng.',
    upEn: 'Your greatest power lies in calm resilience, compassion, and gentle emotional mastery.',
    revVi: 'Tự ti, kiệt sức cảm xúc hoặc tự trách bản thân; hãy dịu dàng với chính mình hơn.',
    revEn: 'Self-doubt or emotional fatigue; offer yourself the same patience you give others.',
    loveVi: 'Tình yêu bền bỉ được nuôi dưỡng bằng sự kiên nhẫn, thấu cảm và dịu dàng.',
    loveEn: 'Enduring love strengthened by patience, empathy, and mutual trust.',
    careerVi: 'Giải quyết khéo léo tình huống khó nhờ sự bình tĩnh và bản lĩnh vững vàng.',
    careerEn: 'Handling pressure gracefully with quiet confidence and steady perseverance.'
  },
  {
    id: 9,
    num: 'IX',
    code: 'ar09',
    wiki: 'RWS_Tarot_09_Hermit.jpg',
    en: 'The Hermit',
    vi: 'Ẩn Sĩ',
    keyEn: 'Introspection, solitude, inner light, clarity',
    keyVi: 'Chiêm nghiệm, khoảng lặng, ánh sáng nội tâm',
    upVi: 'Một khoảng lặng cần thiết để bạn tách khỏi ồn ào bên ngoài, soi chiếu nội tâm và tìm thấy chân lý riêng.',
    upEn: 'A sacred pause for solitude and reflection reveals the quiet wisdom within you.',
    revVi: 'Cô lập bản thân quá lâu hoặc trốn tránh kết nối; đã đến lúc mở cửa đón ánh sáng.',
    revEn: 'Excessive isolation or withdrawing from support; gently reconnect with the world.',
    loveVi: 'Cần không gian riêng để chữa lành và hiểu rõ điều mình thật sự mong muốn trong tình yêu.',
    loveEn: 'Taking healthy space to heal and clarify what your heart truly seeks.',
    careerVi: 'Tập trung nghiên cứu chuyên sâu, làm việc độc lập và định hình lại mục tiêu dài hạn.',
    careerEn: 'Focused solo work, deep research, and re-evaluating long-term direction.'
  },
  {
    id: 10,
    num: 'X',
    code: 'ar10',
    wiki: 'RWS_Tarot_10_Wheel_of_Fortune.jpg',
    en: 'Wheel of Fortune',
    vi: 'Bánh Xe Số Phận',
    keyEn: 'Turning point, destiny, cycles, serendipity',
    keyVi: 'Bước ngoặt, vận may, chu kỳ mới, nhân duyên',
    upVi: 'Bánh xe vận mệnh đang xoay chuyển theo hướng tích cực, mang đến bước ngoặt bất ngờ và cơ hội đúng lúc.',
    upEn: 'The wheel turns in your favor, bringing fortunate synchronicity and a welcome turning point.',
    revVi: 'Chậm trễ ngoài dự kiến hoặc kháng cự sự thay đổi; hãy linh hoạt thích nghi với nhịp chuyển của cuộc sống.',
    revEn: 'Temporary delays or resisting change; stay adaptable as cycles shift.',
    loveVi: 'Nhân duyên bất ngờ gõ cửa hoặc mối quan hệ bước sang một chương mới tươi sáng hơn.',
    loveEn: 'Fated encounter or a refreshing new chapter unfolding between you two.',
    careerVi: 'Vận may bất ngờ, cơ hội mới xuất hiện giúp tháo gỡ bế tắc trước đó.',
    careerEn: 'Lucky breakthrough or timely opportunity shifting your work momentum upward.'
  },
  {
    id: 11,
    num: 'XI',
    code: 'ar11',
    wiki: 'RWS_Tarot_11_Justice.jpg',
    en: 'Justice',
    vi: 'Công Lý',
    keyEn: 'Truth, fairness, accountability, clarity',
    keyVi: 'Sự thật, công bằng, minh bạch, nhân quả',
    upVi: 'Sự thật được sáng tỏ và mọi nỗ lực chân thành của bạn sẽ nhận về kết quả công bằng, xứng đáng.',
    upEn: 'Truth comes to light and honest efforts bring fair, balanced outcomes.',
    revVi: 'Thiếu khách quan, né tránh trách nhiệm hoặc cảm giác chưa được đối xử công bằng.',
    revEn: 'Unfairness, bias, or avoiding accountability; seek balanced perspective.',
    loveVi: 'Mối quan hệ cần sự minh bạch, sòng phẳng cảm xúc và tôn trọng lẫn nhau.',
    loveEn: 'Honesty, mutual respect, and clear emotional accountability define the bond.',
    careerVi: 'Ký kết hợp đồng thuận lợi, đánh giá công tâm hoặc giải quyết dứt điểm giấy tờ.',
    careerEn: 'Favorable contracts, fair evaluations, and clear resolution of formal matters.'
  },
  {
    id: 12,
    num: 'XII',
    code: 'ar12',
    wiki: 'RWS_Tarot_12_Hanged_Man.jpg',
    en: 'The Hanged Man',
    vi: 'Người Treo Ngược',
    keyEn: 'New perspective, surrender, pause, insight',
    keyVi: 'Góc nhìn mới, buông bỏ kiểm soát, tạm dừng',
    upVi: 'Tạm dừng lại không phải là thất bại, mà là cơ hội để bạn nhìn mọi việc ở một góc độ hoàn toàn mới.',
    upEn: 'Pausing to surrender control opens a transformative new perspective.',
    revVi: 'Chần chừ quá lâu hoặc cố chấp giữ điều không còn phù hợp.',
    revEn: 'Stalling needlessly or clinging to situations ready to be released.',
    loveVi: 'Mối quan hệ tạm chững lại để cả hai suy ngẫm và nhìn nhận lại cảm xúc thật.',
    loveEn: 'A temporary pause invites both people to reflect and see things clearly.',
    careerVi: 'Chờ đợi thời điểm thích hợp, thay đổi cách tiếp cận sẽ mở ra lối đi thông thoáng.',
    careerEn: 'Step back and reframe your strategy before making your next career move.'
  },
  {
    id: 13,
    num: 'XIII',
    code: 'ar13',
    wiki: 'RWS_Tarot_13_Death.jpg',
    en: 'Death',
    vi: 'Sự Chuyển Hóa',
    keyEn: 'Transformation, closure, rebirth, renewal',
    keyVi: 'Chuyển hóa, khép lại chương cũ, tái sinh',
    upVi: 'Một chương cũ khép lại trọn vẹn để nhường chỗ cho sự tái sinh mạnh mẽ và phiên bản trưởng thành hơn của bạn.',
    upEn: 'A profound chapter closes cleanly so a renewed, truer version of your life can emerge.',
    revVi: 'Sợ thay đổi, níu kéo quá khứ khiến quá trình chữa lành diễn ra chậm hơn.',
    revEn: 'Resisting necessary endings or clinging to the past delays renewal.',
    loveVi: 'Khép lại tổn thương cũ hoặc thay đổi hoàn toàn cách yêu để hướng tới điều lành mạnh hơn.',
    loveEn: 'Releasing old emotional patterns or transitioning into a healthier chapter.',
    careerVi: 'Chuyển hướng công việc, kết thúc giai đoạn cũ để bước sang hành trình mới phù hợp hơn.',
    careerEn: 'Major career transition—leaving an outdated role behind for fresh growth.'
  },
  {
    id: 14,
    num: 'XIV',
    code: 'ar14',
    wiki: 'RWS_Tarot_14_Temperance.jpg',
    en: 'Temperance',
    vi: 'Sự Cân Bằng',
    keyEn: 'Balance, healing, patience, harmony',
    keyVi: 'Cân bằng, chữa lành, kiên nhẫn, hài hòa',
    upVi: 'Năng lượng chữa lành dịu êm giúp bạn cân bằng lại cảm xúc, tìm thấy nhịp điệu bình yên giữa cuộc sống.',
    upEn: 'Gentle healing energy restores emotional balance, patience, and inner peace.',
    revVi: 'Mất cân bằng giữa công việc và nghỉ ngơi, hoặc nóng vội muốn thấy kết quả ngay.',
    revEn: 'Overindulgence, impatience, or emotional imbalance calling for gentler pacing.',
    loveVi: 'Tình cảm tiến triển tự nhiên, hài hòa, biết lắng nghe và dung hòa khác biệt.',
    loveEn: 'Peaceful, steady love built on mutual understanding and emotional balance.',
    careerVi: 'Phối hợp nhịp nhàng với tập thể, giải quyết công việc êm đẹp và ổn định.',
    careerEn: 'Smooth teamwork, steady progress, and balanced workload management.'
  },
  {
    id: 15,
    num: 'XV',
    code: 'ar15',
    wiki: 'RWS_Tarot_15_Devil.jpg',
    en: 'The Devil',
    vi: 'Ác Quỷ / Ràng Buộc',
    keyEn: 'Attachment, temptation, shadow patterns, release',
    keyVi: 'Ràng buộc, cám dỗ, thói quen cũ, giải thoát',
    upVi: 'Nhận diện những nỗi sợ, sự phụ thuộc cảm xúc hoặc thói quen đang trói buộc bạn—bạn hoàn toàn có quyền tự do bước ra.',
    upEn: 'Recognize unhealthy attachments or limiting fears—you hold the key to set yourself free.',
    revVi: 'Khoảnh khắc thức tỉnh và giải thoát bản thân khỏi mối quan hệ hoặc áp lực độc hại.',
    revEn: 'Breaking free from toxic patterns, addictions, or emotional bondage.',
    loveVi: 'Sức hút mãnh liệt nhưng dễ vướng vào sự kiểm soát, ghen tuông hoặc mập mờ khó dứt.',
    loveEn: 'Intense attraction shadowed by obsession, dependency, or unclear boundaries.',
    careerVi: 'Cảm giác bị kẹt trong áp lực tài chính hoặc công việc; hãy thiết lập lại giới hạn lành mạnh.',
    careerEn: 'Feeling trapped by overwork or financial stress; reclaim your boundaries.'
  },
  {
    id: 16,
    num: 'XVI',
    code: 'ar16',
    wiki: 'RWS_Tarot_16_Tower.jpg',
    en: 'The Tower',
    vi: 'Tòa Tháp',
    keyEn: 'Sudden awakening, breakthrough, truth revealed',
    keyVi: 'Thức tỉnh bất ngờ, phá vỡ giới hạn, sự thật lộ diện',
    upVi: 'Một biến chuyển bất ngờ phá vỡ những gì không còn vững chắc, giúp bạn nhìn rõ sự thật và xây dựng lại từ nền móng thật.',
    upEn: 'A sudden revelation clears away shaky foundations so you can rebuild on truth.',
    revVi: 'Tránh được cú sốc lớn hoặc đang tự kìm nén sự thay đổi tất yếu bên trong.',
    revEn: 'Narrowly avoiding upheaval or delaying an inevitable inner awakening.',
    loveVi: 'Sự thật bất ngờ được phơi bày giúp bạn nhận ra đâu là tình cảm chân thành thật sự.',
    loveEn: 'Sudden honesty shakes up illusions so authentic truth can stand.',
    careerVi: 'Thay đổi đột ngột trong kế hoạch hoặc cơ cấu, mở đường cho cơ hội mới phù hợp hơn.',
    careerEn: 'Unexpected shift in plans that ultimately clears space for better alignment.'
  },
  {
    id: 17,
    num: 'XVII',
    code: 'ar17',
    wiki: 'RWS_Tarot_17_Star.jpg',
    en: 'The Star',
    vi: 'Ngôi Sao Hy Vọng',
    keyEn: 'Hope, healing, renewal, inspiration',
    keyVi: 'Hy vọng, chữa lành, tái sinh, cảm hứng',
    upVi: 'Sau giông bão là bầu trời đầy sao. Vũ trụ gửi đến bạn ánh sáng chữa lành, niềm tin và sự bình yên dịu dàng.',
    upEn: 'After the storm comes starlight—serene healing, renewed faith, and gentle inspiration.',
    revVi: 'Tạm thời mất niềm tin hoặc mệt mỏi; hãy nghỉ ngơi và kết nối lại với điều khiến bạn hạnh phúc.',
    revEn: 'Temporary discouragement; rest and reconnect with what inspires your spirit.',
    loveVi: 'Tình cảm tươi sáng, chữa lành vết thương cũ và mở ra hy vọng kết nối chân thành.',
    loveEn: 'Healing, hopeful romantic energy bringing peace and renewed trust.',
    careerVi: 'Cảm hứng sáng tạo dồi dào, nhận được sự yêu mến và tín hiệu tích cực cho dự định.',
    careerEn: 'Inspired creativity, positive recognition, and promising signs ahead.'
  },
  {
    id: 18,
    num: 'XVIII',
    code: 'ar18',
    wiki: 'RWS_Tarot_18_Moon.jpg',
    en: 'The Moon',
    vi: 'Mặt Trăng',
    keyEn: 'Subconscious, dreams, uncertainty, intuition',
    keyVi: 'Tiềm thức, giấc mơ, mơ hồ, nhạy cảm',
    upVi: 'Mọi thứ chưa hoàn toàn rõ ràng dưới ánh trăng; đừng để nỗi lo âu tưởng tượng dẫn dắt, hãy chậm rãi quan sát.',
    upEn: 'Not everything is visible in moonlight; soothe anxieties and let intuition guide you gently.',
    revVi: 'Sương mù dần tan, những hiểu lầm và nỗi sợ vô hình bắt đầu được giải tỏa.',
    revEn: 'Fog lifting—confusion and hidden fears begin to dissolve into clarity.',
    loveVi: 'Cảm xúc nhạy cảm, dễ suy diễn hoặc có điều chưa nói hết; cần trò chuyện nhẹ nhàng để hiểu nhau.',
    loveEn: 'Heightened sensitivity or unspoken feelings; gentle honesty clears confusion.',
    careerVi: 'Thiếu thông tin rõ ràng, nên kiểm tra kỹ chi tiết trước khi đưa ra quyết định lớn.',
    careerEn: 'Ambiguous details; double-check facts before committing to major decisions.'
  },
  {
    id: 19,
    num: 'XIX',
    code: 'ar19',
    wiki: 'RWS_Tarot_19_Sun.jpg',
    en: 'The Sun',
    vi: 'Mặt Trời',
    keyEn: 'Joy, clarity, vitality, warmth, success',
    keyVi: 'Niềm vui, rạng rỡ, thành công, ấm áp',
    upVi: 'Ánh nắng rực rỡ chiếu sáng mọi ngóc ngách! Niềm vui, sự tự tin và thành công viên mãn đang đến với bạn.',
    upEn: 'Radiant warmth illuminates your path with joy, clarity, vitality, and success.',
    revVi: 'Niềm vui có phần chậm nhịp hơn dự kiến nhưng năng lượng tích cực vẫn luôn ở bên bạn.',
    revEn: 'Temporary cloudiness, yet warmth and optimism remain close at hand.',
    loveVi: 'Tình yêu rạng rỡ, ấm áp, công khai và ngập tràn tiếng cười hạnh phúc.',
    loveEn: 'Joyful, open-hearted romance filled with warmth, clarity, and mutual happiness.',
    careerVi: 'Thành công rực rỡ, được ghi nhận xứng đáng và tràn đầy năng lượng tích cực.',
    careerEn: 'Shining success, well-earned recognition, and vibrant creative energy.'
  },
  {
    id: 20,
    num: 'XX',
    code: 'ar20',
    wiki: 'RWS_Tarot_20_Judgement.jpg',
    en: 'Judgement',
    vi: 'Sự Phán Xét / Thức Tỉnh',
    keyEn: 'Awakening, renewal, calling, forgiveness',
    keyVi: 'Tiếng gọi nội tâm, tha thứ, tái sinh, quyết định',
    upVi: 'Tiếng gọi thức tỉnh giúp bạn tha thứ cho quá khứ, rút ra bài học quý giá và bước sang trang mới nhẹ nhõm.',
    upEn: 'A clear inner calling invites forgiveness of the past and a bold step into renewal.',
    revVi: 'Tự phán xét bản thân quá khắt khe hoặc chần chừ trước cơ hội làm lại từ đầu.',
    revEn: 'Harsh self-criticism or hesitating to answer an important turning point.',
    loveVi: 'Cơ hội đối diện thẳng thắn, hóa giải hiểu lầm cũ hoặc quyết định rõ ràng cho mối quan hệ.',
    loveEn: 'Honest reckoning, healing past misunderstandings, or a defining relationship decision.',
    careerVi: 'Bước ngoặt nghề nghiệp quan trọng, tìm thấy công việc đúng với giá trị sống.',
    careerEn: 'Meaningful career awakening aligned with your deeper purpose.'
  },
  {
    id: 21,
    num: 'XXI',
    code: 'ar21',
    wiki: 'RWS_Tarot_21_World.jpg',
    en: 'The World',
    vi: 'Thế Giới',
    keyEn: 'Completion, wholeness, fulfillment, achievement',
    keyVi: 'Trọn vẹn, hoàn thành, viên mãn, vươn xa',
    upVi: 'Một chu kỳ lớn khép lại viên mãn! Bạn đã trưởng thành, trọn vẹn và sẵn sàng mở rộng cánh cửa ra thế giới rộng lớn.',
    upEn: 'A major cycle reaches joyful completion—celebrate your growth and step onto a wider stage.',
    revVi: 'Chỉ còn một bước nhỏ nữa để hoàn tất trọn vẹn; hãy kiên nhẫn khép lại những chi tiết cuối cùng.',
    revEn: 'Nearly at the finish line—tie up final loose ends to achieve full closure.',
    loveVi: 'Cảm giác trọn vẹn, bình yên bên nhau hoặc mở rộng kết nối qua những chuyến đi.',
    loveEn: 'Deep fulfillment, wholeness together, or connection blossoming across distances.',
    careerVi: 'Hoàn thành xuất sắc mục tiêu lớn, mở ra cơ hội hợp tác quốc tế hoặc bước tiến mới.',
    careerEn: 'Major milestone accomplished, opening doors to broader opportunities.'
  }
];

const SUIT_CONFIG = [
  {
    suit: 'Wands',
    suitVi: 'Gậy',
    prefix: 'wa',
    elementVi: 'Lửa – Đam mê, hành động & sáng tạo',
    elementEn: 'Fire – Passion, action & creativity'
  },
  {
    suit: 'Cups',
    suitVi: 'Cốc',
    prefix: 'cu',
    elementVi: 'Nước – Cảm xúc, tình yêu & trực giác',
    elementEn: 'Water – Emotions, love & intuition'
  },
  {
    suit: 'Swords',
    suitVi: 'Kiếm',
    prefix: 'sw',
    elementVi: 'Khí – Lý trí, giao tiếp & sự thật',
    elementEn: 'Air – Intellect, communication & truth'
  },
  {
    suit: 'Pentacles',
    suitVi: 'Tiền',
    prefix: 'pe',
    elementVi: 'Đất – Công việc, tài chính & thực tế',
    elementEn: 'Earth – Career, finances & stability'
  }
];

const RANKS_DATA = [
  {
    num: 'ACE',
    idx: 1,
    en: 'Ace',
    vi: 'Át',
    themeVi: 'Khởi đầu thuần khiết & cơ hội mới',
    themeEn: 'Pure new beginning & fresh spark'
  },
  {
    num: '2',
    idx: 2,
    en: 'Two',
    vi: 'Hai',
    themeVi: 'Lựa chọn, cân bằng & kết nối đôi',
    themeEn: 'Choice, balance & dual partnership'
  },
  {
    num: '3',
    idx: 3,
    en: 'Three',
    vi: 'Ba',
    themeVi: 'Mở rộng, hợp tác & bước đầu thành quả',
    themeEn: 'Expansion, collaboration & early growth'
  },
  {
    num: '4',
    idx: 4,
    en: 'Four',
    vi: 'Bốn',
    themeVi: 'Nền tảng ổn định, nghỉ ngơi & củng cố',
    themeEn: 'Stability, rest & consolidation'
  },
  {
    num: '5',
    idx: 5,
    en: 'Five',
    vi: 'Năm',
    themeVi: 'Thử thách, cọ xát & bài học trưởng thành',
    themeEn: 'Challenge, friction & growth lesson'
  },
  {
    num: '6',
    idx: 6,
    en: 'Six',
    vi: 'Sáu',
    themeVi: 'Hài hòa, sẻ chia & bước tiến thuận lợi',
    themeEn: 'Harmony, reciprocity & smooth progress'
  },
  {
    num: '7',
    idx: 7,
    en: 'Seven',
    vi: 'Bảy',
    themeVi: 'Kiên định, đánh giá chiến lược & giữ vững lập trường',
    themeEn: 'Perseverance, reflection & inner resolve'
  },
  {
    num: '8',
    idx: 8,
    en: 'Eight',
    vi: 'Tám',
    themeVi: 'Chuyển động nhanh, rèn luyện & bứt phá',
    themeEn: 'Swift momentum, mastery & shift'
  },
  {
    num: '9',
    idx: 9,
    en: 'Nine',
    vi: 'Chín',
    themeVi: 'Tự chủ, gần chạm đích & chiều sâu cá nhân',
    themeEn: 'Resilience, near-completion & fulfillment'
  },
  {
    num: '10',
    idx: 10,
    en: 'Ten',
    vi: 'Mười',
    themeVi: 'Hoàn tất chu kỳ, kết quả trọn vẹn hoặc gánh vác',
    themeEn: 'Cycle completion, culmination & legacy'
  },
  {
    num: 'PAGE',
    idx: 11,
    en: 'Page',
    vi: 'Tiểu Đồng',
    themeVi: 'Tin tức mới, sự tò mò & tinh thần học hỏi',
    themeEn: 'Fresh message, curiosity & beginner spark'
  },
  {
    num: 'KNIGHT',
    idx: 12,
    en: 'Knight',
    vi: 'Hiệp Sĩ',
    themeVi: 'Hành động mạnh mẽ, theo đuổi mục tiêu',
    themeEn: 'Focused pursuit, movement & dedication'
  },
  {
    num: 'QUEEN',
    idx: 13,
    en: 'Queen',
    vi: 'Nữ Hoàng',
    themeVi: 'Thấu cảm, làm chủ nội tâm & nuôi dưỡng',
    themeEn: 'Emotional mastery, warmth & intuition'
  },
  {
    num: 'KING',
    idx: 14,
    en: 'King',
    vi: 'Quốc Vương',
    themeVi: 'Bản lĩnh, tầm nhìn & làm chủ hoàn cảnh',
    themeEn: 'Leadership, wisdom & external mastery'
  }
];

const MINOR_ARCANA_DATA = SUIT_CONFIG.flatMap((s, sIdx) =>
  RANKS_DATA.map((r, rIdx) => {
    const id = 22 + sIdx * 14 + rIdx;
    const code = `${s.prefix}${String(r.idx).padStart(2, '0')}`;
    const wikiRank =
      r.idx === 1
        ? '01'
        : r.idx <= 10
        ? String(r.idx).padStart(2, '0')
        : r.en;
    const wiki = `${s.suit}${wikiRank}.jpg`;
    return {
      id,
      num: r.num,
      arcana: 'Minor',
      suit: s.suit,
      code,
      wiki,
      en: `${r.en} of ${s.suit}`,
      vi: `${r.vi} ${s.suitVi}`,
      keyEn: `${r.themeEn} (${s.suit})`,
      keyVi: `${r.themeVi} (${s.suitVi})`,
      upVi: `Năng lượng bộ ${s.suitVi} (${s.elementVi}) kết hợp cùng ${r.themeVi.toLowerCase()}, mở ra tín hiệu rõ ràng cho tình huống hiện tại của bạn.`,
      upEn: `${s.suit} energy (${s.elementEn}) blends with ${r.themeEn.toLowerCase()}, offering clear insight into your situation.`,
      revVi: `Năng lượng ${r.vi} ${s.suitVi} đang ở trạng thái nội tâm hoặc chậm nhịp hơn, nhắc bạn điều chỉnh lại sự cân bằng trước khi tiến tiếp.`,
      revEn: `${r.en} of ${s.suit} reversed suggests internalized or delayed energy—recalibrate before pushing forward.`,
      loveVi:
        s.suit === 'Cups'
          ? `Cảm xúc chân thành, lắng nghe trái tim và nuôi dưỡng sự gắn kết ấm áp (${r.themeVi.toLowerCase()}).`
          : s.suit === 'Wands'
          ? `Sức hút nhiệt thành, chủ động tạo bất ngờ và làm mới ngọn lửa tình cảm.`
          : s.suit === 'Swords'
          ? `Cần giao tiếp thẳng thắn, rõ ràng để tháo gỡ suy nghĩ và hiểu lầm.`
          : `Tình cảm thực tế, bền bỉ, thể hiện qua sự quan tâm và đồng hành mỗi ngày.`,
      loveEn:
        s.suit === 'Cups'
          ? `Heartfelt emotional flow and gentle affection (${r.themeEn.toLowerCase()}).`
          : s.suit === 'Wands'
          ? `Passionate spark, playful initiative, and shared excitement.`
          : s.suit === 'Swords'
          ? `Clear, honest communication brings mental clarity between you two.`
          : `Grounded loyalty, steady care, and practical devotion.`,
      careerVi:
        s.suit === 'Pentacles'
          ? `Tiến triển vững chắc về công việc, kỹ năng thực tế và giá trị tài chính.`
          : s.suit === 'Wands'
          ? `Nhiệt huyết sáng tạo, chủ động nắm bắt cơ hội bứt phá trong công việc.`
          : s.suit === 'Swords'
          ? `Tư duy sắc bén, lập kế hoạch rõ ràng và giải quyết vấn đề hiệu quả.`
          : `Môi trường làm việc hài hòa, trực giác tốt và sự hỗ trợ từ đồng nghiệp.`,
      careerEn:
        s.suit === 'Pentacles'
          ? `Tangible progress in work, practical skills, and financial stability.`
          : s.suit === 'Wands'
          ? `Creative drive and bold initiative propel your projects forward.`
          : s.suit === 'Swords'
          ? `Sharp strategy, clear planning, and decisive problem-solving.`
          : `Supportive teamwork and intuitive alignment in your career.`
    };
  })
);

const FULL_TAROT_DECK = [
  ...MAJOR_ARCANA_DATA.map((m) => ({ ...m, arcana: 'Major', suit: 'Major' })),
  ...MINOR_ARCANA_DATA
];

// Multi-mirror public domain 1909 Rider–Waite–Smith image resolver
function getRWSImageCandidates(card) {
  if (!card) return [];
  const urls = [];
  if (card.code) {
    urls.push(`https://www.sacred-texts.com/tarot/pkt/img/${card.code}.jpg`);
  }
  if (card.wiki) {
    urls.push(`https://commons.wikimedia.org/wiki/Special:FilePath/${card.wiki}`);
  }
  return urls;
}

// ============================================================================
// 4. RIDER-WAITE-SMITH CARD FACE & CARD BACK COMPONENTS
// ============================================================================
const TarotCardFaceSVG = React.memo(({ card, isReversed = false, lang = 'vi' }) => {
  const candidates = useMemo(() => getRWSImageCandidates(card), [card]);
  const [sourceIdx, setSourceIdx] = useState(0);
  const [imgStatus, setImgStatus] = useState('loading');

  useEffect(() => {
    setSourceIdx(0);
    setImgStatus('loading');
  }, [card?.id]);

  const handleImgError = () => {
    if (sourceIdx + 1 < candidates.length) {
      setSourceIdx((prev) => prev + 1);
    } else {
      setImgStatus('error');
    }
  };

  const suitPalette =
    card.suit === 'Wands'
      ? { accent: '#C85A32', wash: '#F6DFC4' }
      : card.suit === 'Cups'
      ? { accent: '#3B6E8C', wash: '#DCEBF4' }
      : card.suit === 'Swords'
      ? { accent: '#5D667A', wash: '#E4E7F0' }
      : card.suit === 'Pentacles'
      ? { accent: '#5B7F46', wash: '#E4EEDB' }
      : { accent: '#A87654', wash: '#F3E3CA' };

  return (
    <div
      className={`relative w-full h-full rounded-[14px] overflow-hidden bg-[#F2E8D3] border-[2px] border-[#241B15] shadow-[0_14px_30px_-10px_rgba(36,27,21,0.42)] flex flex-col justify-between select-none will-change-transform transition-transform duration-500 ${
        isReversed ? 'rotate-180' : ''
      }`}
    >
      {/* Genuine 1909 Pamela Colman Smith Rider–Waite–Smith Illustration */}
      <div className="relative flex-1 w-full h-full bg-[#EFE4CE] overflow-hidden">
        {imgStatus !== 'error' && candidates[sourceIdx] && (
          <img
            src={candidates[sourceIdx]}
            alt={`${card.en} — Rider-Waite-Smith Tarot (1909)`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setImgStatus('loaded')}
            onError={handleImgError}
            className={`relative z-10 w-full h-full object-cover object-center transition-opacity duration-300 ${
              imgStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Instant 1909 Woodcut-Style Illustrated Parchment Art (Always visible while loading or if offline) */}
        <svg
          viewBox="0 0 180 290"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect x="0" y="0" width="180" height="290" fill="#F2E8D3" />
          <rect x="8" y="8" width="164" height="274" fill={suitPalette.wash} stroke="#241B15" strokeWidth="1.8" />
          <rect x="13" y="13" width="154" height="232" fill="#F8F1E1" stroke="#241B15" strokeWidth="1" />
          {/* Radiant 1909 Sunburst & Clouds */}
          <circle cx="90" cy="76" r="28" fill="#E8C25B" fillOpacity="0.65" stroke="#241B15" strokeWidth="1.2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="90"
              y1="76"
              x2={90 + 44 * Math.cos((deg * Math.PI) / 180)}
              y2={76 + 44 * Math.sin((deg * Math.PI) / 180)}
              stroke="#241B15"
              strokeWidth="0.9"
              strokeDasharray="3 2"
            />
          ))}
          {/* Rolling Hills & Horizon */}
          <path d="M13 185 Q55 162 95 182 T167 175 L167 245 L13 245 Z" fill="#C4CFA4" stroke="#241B15" strokeWidth="1.2" />
          <path d="M13 205 Q75 190 167 210 L167 245 L13 245 Z" fill="#A3B582" stroke="#241B15" strokeWidth="1.2" />
          {/* Symbolic Emblem in Center */}
          <circle cx="90" cy="142" r="24" fill="#F6E9CE" stroke="#241B15" strokeWidth="1.6" />
          <polygon
            points="90,122 95,136 110,136 98,145 103,159 90,150 77,159 82,145 70,136 85,136"
            fill={suitPalette.accent}
            stroke="#241B15"
            strokeWidth="1.2"
          />
          {/* Top Roman Numeral / Rank */}
          <text
            x="90"
            y="29"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="13"
            fontWeight="bold"
            fill="#241B15"
          >
            {card.num}
          </text>
          {/* Classic RWS Bottom Banner */}
          <rect x="13" y="248" width="154" height="29" fill="#F2E8D3" stroke="#241B15" strokeWidth="1.2" />
          <text
            x="90"
            y="266"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="10.5"
            fontWeight="bold"
            letterSpacing="0.8"
            fill="#241B15"
          >
            {card.en.toUpperCase()}
          </text>
        </svg>
      </div>

      {/* Subtle Vietnamese Translation Strip on Bottom Edge */}
      {lang === 'vi' && (
        <div className="relative z-20 bg-[#F3E9D4]/95 border-t border-[#241B15]/45 px-1.5 py-[3px] text-center">
          <p className="text-[9px] sm:text-[10px] font-bold text-[#241B15] leading-tight truncate">
            {card.vi}
          </p>
        </div>
      )}
    </div>
  );
});

// Classic 1909 Blue/Crimson Tudor Rose & Lily Lattice RWS Card Back + Brianna Emblem
const TarotCardBackSVG = React.memo(({ isSelected = false }) => (
  <div
    className={`w-full h-full rounded-[14px] border-[2px] will-change-transform transition-all duration-300 flex items-center justify-center relative overflow-hidden bg-[#ECE3D0] p-1.5 ${
      isSelected
        ? 'border-[#A87654] ring-2 ring-[#D8A3A6] scale-105 shadow-lg'
        : 'border-[#2D3C54] hover:border-[#A87654] shadow-[0_10px_22px_-8px_rgba(36,27,21,0.28)]'
    }`}
  >
    <div className="w-full h-full rounded-[9px] border border-[#3C5377] bg-[#E8DEC8] relative overflow-hidden flex items-center justify-center">
      <svg viewBox="0 0 120 190" className="w-full h-full">
        <defs>
          <pattern id="rwsLattice" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 10 L10 0 L20 10 L10 20 Z" fill="none" stroke="#4D6A96" strokeWidth="1" />
            <circle cx="10" cy="10" r="2.6" fill="#C97C7E" />
            <circle cx="0" cy="0" r="1.4" fill="#3C5377" />
            <circle cx="20" cy="0" r="1.4" fill="#3C5377" />
          </pattern>
        </defs>
        <rect x="4" y="4" width="112" height="182" fill="url(#rwsLattice)" />
        <rect x="4" y="4" width="112" height="182" fill="none" stroke="#3C5377" strokeWidth="2" />
        {/* Central Medallion */}
        <circle cx="60" cy="95" r="24" fill="#F6F0E8" stroke="#3C5377" strokeWidth="1.8" />
        <circle cx="60" cy="95" r="19" fill="none" stroke="#A87654" strokeWidth="1" strokeDasharray="2 2" />
        <path
          d="M60 95 C52 84, 41 83, 42 93 C43 99, 52 101, 60 98 C51 101, 45 108, 51 112 C56 115, 59 106, 60 99 Z"
          fill="#D6A3A6"
        />
        <path
          d="M60 95 C68 84, 79 83, 78 93 C77 99, 68 101, 60 98 C69 101, 75 108, 69 112 C64 115, 61 106, 60 99 Z"
          fill="#A37250"
        />
      </svg>
    </div>
  </div>
));

// ============================================================================
// 5. BANK & CONTACT CONSTANTS (EXACT USER DETAILS)
// ============================================================================
const BANK_INFO = {
  bankName: 'VIETCOMBANK',
  bin: '970436',
  accountNumber: '1041587067',
  accountHolder: 'NGUYEN HUYNH MINH ANH',
  method: 'VietQR / NAPAS 247'
};

const HOTLINE = '0375828109';
const HOTLINE_DISPLAY = '0375 828 109';
const DOMAIN_MAIN = 'briannatarot.vn';

// Clean QR Vector Fallback (uses uploaded /ck.jpg first if present)
function getVietQRUrl(order) {
  return `https://img.vietqr.io/image/970436-1041587067-compact2.png?amount=${order.amount}&addInfo=${encodeURIComponent(
    order.transferDesc
  )}&accountName=${encodeURIComponent(BANK_INFO.accountHolder)}`;
}

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('brianna_lang') || 'vi';
    } catch {
      return 'vi';
    }
  });
  const [toneMode, setToneMode] = useState(() => {
    try {
      return localStorage.getItem('brianna_tone') || 'hybrid';
    } catch {
      return 'hybrid';
    }
  }); // 'hybrid' (vừa sáng vừa tối) | 'light' | 'dark'
  const [activePage, setActivePage] = useState('home'); // 'home' | 'services' | 'pricing' | 'reading' | 'library' | 'book' | 'payment' | 'dashboard'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  // Admin & Legal Modals
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminPassInput, setAdminPassInput] = useState('');
  const [adminPassError, setAdminPassError] = useState(false);
  const [legalModal, setLegalModal] = useState(null); // 'privacy' | 'terms' | 'refund' | 'payment' | 'domain'

  const [services, setServices] = useState(() => {
    try {
      const saved = localStorage.getItem('brianna_services');
      return saved ? JSON.parse(saved) : INITIAL_SERVICES;
    } catch {
      return INITIAL_SERVICES;
    }
  });

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('brianna_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('brianna_orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return [
      {
        id: 'BT20260001',
        orderNumber: 'BT20260001',
        createdAt: '2026-11-29 19:30',
        customerName: 'Lê Ngọc Anh',
        dob: '2002-05-14',
        email: 'ngocanh.le@example.com',
        phone: '0908123456',
        contactMethod: 'Zalo',
        serviceId: 'sp-love',
        serviceNameVi: 'Chủ Đề: Tình Yêu & Mối Quan Hệ',
        serviceNameEn: 'Special Topic: Love & Relationships',
        category: 'Love & Relationship',
        amount: 130000,
        transferDesc: 'BRIANNA BT20260001',
        status: 'COMPLETED',
        questions: ['Tình cảm của bạn ấy dành cho mình trong 3 tháng tới sẽ tiến triển như thế nào?'],
        person2: { name: 'Minh Quân', dob: '2000-11-02', status: 'Talking stage' },
        additionalInfo: 'Tụi mình đã tìm hiểu được 4 tháng nhưng dạo gần đây hơi ít nhắn tin.',
        receiptPreview: 'sample-receipt-verified.jpg',
        receiptFileName: 'vietcombank_ck_130k.jpg',
        readingResult: {
          deliveredAt: '2026-11-30 10:15',
          cards: [
            { cardId: 2, isReversed: false },
            { cardId: 17, isReversed: false },
            { cardId: 6, isReversed: false }
          ],
          interpretationVi:
            'Chào Ngọc Anh thương mến, trải bài của bạn mở ra với The High Priestess, The Star và The Lovers. Bạn ấy không hề lạnh nhạt đâu mà đang cần một khoảng lặng nhỏ để sắp xếp lại công việc cá nhân. Lá Ngôi Sao Hy Vọng cho thấy sợi dây kết nối giữa hai bạn rất sáng và chân thành; khoảng 2–3 tuần tới sẽ có một cuộc trò chuyện cởi mở giúp hai bạn bước qua giai đoạn mập mờ để rõ ràng hơn với nhau nhé.',
          interpretationEn:
            'Dear Ngoc Anh, your spread reveals The High Priestess, The Star, and The Lovers. They aren’t pulling away—just taking quiet space to organize personal responsibilities. The Star brings gentle renewal: within 2–3 weeks, an open conversation will guide you both past ambiguity into warm clarity.'
        }
      }
    ];
  });

  // Persist state smoothly
  useEffect(() => {
    try {
      localStorage.setItem('brianna_lang', lang);
      localStorage.setItem('brianna_tone', toneMode);
    } catch {}
  }, [lang, toneMode]);

  useEffect(() => {
    try {
      localStorage.setItem('brianna_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('brianna_services', JSON.stringify(services));
      localStorage.setItem('brianna_reviews', JSON.stringify(reviews));
    } catch {}
  }, [services, reviews]);

  // Hash route support (#xem-tarot, #dat-lich, #bang-gia, #thu-vien, #don-hang, #admin)
  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash.replace('#', '').toLowerCase();
      if (h === 'dich-vu' || h === 'services') setActivePage('services');
      else if (h === 'bang-gia' || h === 'pricing') setActivePage('pricing');
      else if (h === 'xem-tarot' || h === 'reading') setActivePage('reading');
      else if (h === 'thu-vien' || h === 'library') setActivePage('library');
      else if (h === 'dat-lich' || h === 'book') setActivePage('book');
      else if (h === 'don-hang' || h === 'orders') setActivePage('dashboard');
      else if (h === 'admin') {
        setActivePage('dashboard');
        setAdminModalOpen(true);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const navigateToPage = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const slugMap = {
        home: '',
        services: 'dich-vu',
        pricing: 'bang-gia',
        reading: 'xem-tarot',
        library: 'thu-vien',
        book: 'dat-lich',
        dashboard: 'don-hang'
      };
      const slug = slugMap[pageId];
      window.history.replaceState(null, '', slug ? `#${slug}` : window.location.pathname);
    }
  };

  // ==========================================================================
  // AUTOMATED FREE TAROT READING STATE
  // ==========================================================================
  const [selectedSpreadId, setSelectedSpreadId] = useState('three');
  const [readingIntention, setReadingIntention] = useState('');
  const [readingCategoryTag, setReadingCategoryTag] = useState('Tình cảm / Love');
  const [shuffledDeck, setShuffledDeck] = useState(() => [...FULL_TAROT_DECK]);
  const [pickedIndices, setPickedIndices] = useState([]);
  const [revealedCards, setRevealedCards] = useState([]); // [{ card, isReversed, positionVi, positionEn }]
  const [isShuffling, setIsShuffling] = useState(false);

  const currentSpread = useMemo(
    () => SPREAD_TYPES.find((s) => s.id === selectedSpreadId) || SPREAD_TYPES[1],
    [selectedSpreadId]
  );

  const triggerShuffleDeck = (spreadIdOverride = selectedSpreadId) => {
    setIsShuffling(true);
    setPickedIndices([]);
    setRevealedCards([]);
    setTimeout(() => {
      const copy = [...FULL_TAROT_DECK];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      setShuffledDeck(copy);
      setIsShuffling(false);
      if (spreadIdOverride !== selectedSpreadId) {
        setSelectedSpreadId(spreadIdOverride);
      }
    }, 320);
  };

  const handlePickCardFromFan = (deckIdx) => {
    if (isShuffling || revealedCards.length > 0) return;
    if (pickedIndices.includes(deckIdx)) {
      setPickedIndices((prev) => prev.filter((i) => i !== deckIdx));
      return;
    }
    if (pickedIndices.length >= currentSpread.count) return;
    const next = [...pickedIndices, deckIdx];
    setPickedIndices(next);

    if (next.length === currentSpread.count) {
      setTimeout(() => {
        const drawn = next.map((idx, posIdx) => ({
          card: shuffledDeck[idx],
          isReversed: Math.random() < 0.32,
          positionVi: currentSpread.positionsVi[posIdx] || `Vị trí ${posIdx + 1}`,
          positionEn: currentSpread.positionsEn[posIdx] || `Position ${posIdx + 1}`
        }));
        setRevealedCards(drawn);
      }, 360);
    }
  };

  const handleInstantDraw = () => {
    const copy = [...FULL_TAROT_DECK];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setShuffledDeck(copy);
    const indices = Array.from({ length: currentSpread.count }, (_, idx) => idx);
    setPickedIndices(indices);
    const drawn = indices.map((idx, posIdx) => ({
      card: copy[idx],
      isReversed: Math.random() < 0.32,
      positionVi: currentSpread.positionsVi[posIdx] || `Vị trí ${posIdx + 1}`,
      positionEn: currentSpread.positionsEn[posIdx] || `Position ${posIdx + 1}`
    }));
    setRevealedCards(drawn);
  };

  // Synthesized Overall Summary for Free Reading
  const synthesizedReading = useMemo(() => {
    if (revealedCards.length === 0) return null;
    const uprightCount = revealedCards.filter((r) => !r.isReversed).length;
    const reversedCount = revealedCards.length - uprightCount;
    const majorCount = revealedCards.filter((r) => r.card.arcana === 'Major').length;
    const first = revealedCards[0];
    const last = revealedCards[revealedCards.length - 1];
    const middle = revealedCards.length > 2 ? revealedCards[Math.floor(revealedCards.length / 2)] : null;

    const topicContextVi = readingIntention.trim()
      ? `Về điều bạn đang trăn trở (“${readingIntention.trim()}”) thuộc chủ đề ${readingCategoryTag}, `
      : `Trong chủ đề ${readingCategoryTag} mà bạn đang kết nối năng lượng, `;

    const topicContextEn = readingIntention.trim()
      ? `Regarding your intention (“${readingIntention.trim()}”) under ${readingCategoryTag}, `
      : `Within the ${readingCategoryTag} energy you tuned into, `;

    const arcanaNoteVi =
      majorCount >= Math.ceil(revealedCards.length / 2)
        ? `trải bài xuất hiện ${majorCount}/${revealedCards.length} lá Bộ Ẩn Chính (Major Arcana), cho thấy đây là một bước ngoặt quan trọng mang tính bài học trưởng thành và định hướng lớn từ vũ trụ.`
        : `năng lượng chủ đạo đến từ các lá Bộ Ẩn Phụ, nhấn mạnh rằng kết quả nằm ở những hành động nhỏ, sự giao tiếp và lựa chọn chủ động của bạn mỗi ngày.`;

    const arcanaNoteEn =
      majorCount >= Math.ceil(revealedCards.length / 2)
        ? `the spread carries ${majorCount}/${revealedCards.length} Major Arcana cards, signaling a meaningful life lesson and pivotal turning point.`
        : `Minor Arcana energies lead this spread, reminding you that daily choices, conversations, and grounded steps shape the outcome.`;

    const flowVi =
      revealedCards.length === 1
        ? `Lá bài ${first.card.vi} (${first.isReversed ? 'Ngược' : 'Xuôi'}) gửi đến bạn thông điệp cốt lõi: ${
            first.isReversed ? first.card.revVi : first.card.upVi
          }`
        : `Năng lượng mở đầu với ${first.card.vi} (${first.isReversed ? 'Ngược' : 'Xuôi'})${
            middle ? `, đi qua điểm chuyển tiếp của ${middle.card.vi} (${middle.isReversed ? 'Ngược' : 'Xuôi'})` : ''
          } và hội tụ tại ${last.card.vi} (${last.isReversed ? 'Ngược' : 'Xuôi'}). ${
            last.isReversed ? last.card.revVi : last.card.upVi
          }`;

    const flowEn =
      revealedCards.length === 1
        ? `${first.card.en} (${first.isReversed ? 'Reversed' : 'Upright'}) highlights your core guidance: ${
            first.isReversed ? first.card.revEn : first.card.upEn
          }`
        : `Your energy opens with ${first.card.en} (${first.isReversed ? 'Reversed' : 'Upright'})${
            middle ? `, moves through ${middle.card.en} (${middle.isReversed ? 'Reversed' : 'Upright'})` : ''
          }, and culminates in ${last.card.en} (${last.isReversed ? 'Reversed' : 'Upright'}). ${
            last.isReversed ? last.card.revEn : last.card.upEn
          }`;

    const takeawayVi =
      reversedCount > uprightCount
        ? 'Lời nhắn nhủ từ Brianna Tarot: Vì có nhiều lá bài ngược xuất hiện, vũ trụ khuyên bạn nên chậm lại một nhịp để chăm sóc cảm xúc bên trong và tháo gỡ các nút thắt cũ trước khi đưa ra quyết định lớn.'
        : 'Lời nhắn nhủ từ Brianna Tarot: Dòng năng lượng xuôi chiếm ưu thế cho thấy cánh cửa đang mở thuận lợi—hãy tin vào trực giác của mình và bước đi với tâm thế bình an, chân thành.';

    const takeawayEn =
      reversedCount > uprightCount
        ? 'Brianna Tarot Note: With several reversed cards appearing, pause gently to untangle inner doubts and nurture yourself before making a major leap.'
        : 'Brianna Tarot Note: Strong upright momentum surrounds you—trust your intuition and move forward with calm, authentic confidence.';

    return {
      uprightCount,
      reversedCount,
      majorCount,
      narrativeVi: `${topicContextVi}${arcanaNoteVi} ${flowVi}`,
      narrativeEn: `${topicContextEn}${arcanaNoteEn} ${flowEn}`,
      takeawayVi,
      takeawayEn
    };
  }, [revealedCards, readingIntention, readingCategoryTag]);

  // ==========================================================================
  // 78-CARD RIDER-WAITE-SMITH LIBRARY STATE
  // ==========================================================================
  const [libraryFilter, setLibraryFilter] = useState('ALL');
  const [librarySearch, setLibrarySearch] = useState('');
  const [debouncedLibrarySearch, setDebouncedLibrarySearch] = useState('');
  const [flippedLibraryCards, setFlippedLibraryCards] = useState({});
  const [selectedCardModal, setSelectedCardModal] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedLibrarySearch(librarySearch), 160);
    return () => clearTimeout(timer);
  }, [librarySearch]);

  const filteredLibraryDeck = useMemo(() => {
    return FULL_TAROT_DECK.filter((c) => {
      const matchesTab =
        libraryFilter === 'ALL' ||
        (libraryFilter === 'Major' && c.arcana === 'Major') ||
        c.suit === libraryFilter;
      const q = debouncedLibrarySearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.en.toLowerCase().includes(q) ||
        c.vi.toLowerCase().includes(q) ||
        c.keyEn.toLowerCase().includes(q) ||
        c.keyVi.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [libraryFilter, debouncedLibrarySearch]);

  // ==========================================================================
  // 1:1 HUMAN BOOKING & PAYMENT STATE
  // ==========================================================================
  const [selectedServiceId, setSelectedServiceId] = useState('sp-love');
  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) || services[0],
    [services, selectedServiceId]
  );

  const [bookingForm, setBookingForm] = useState({
    customerName: '',
    dob: '',
    email: '',
    phone: '',
    contactMethod: 'Zalo',
    category: 'Love & Relationship',
    questions: [''],
    preferredTime: '',
    additionalInfo: '',
    person2Name: '',
    person2Dob: '',
    person2Status: 'Talking stage'
  });
  const [formErrors, setFormErrors] = useState({});
  const [activePaymentOrderId, setActivePaymentOrderId] = useState(null);
  const [receiptPreview, setReceiptPreview] = useState(null);
  const [receiptFileName, setReceiptFileName] = useState('');
  const [qrImgSrc, setQrImgSrc] = useState('/ck.jpg');

  const isLoveCategory =
    selectedService?.group === 'special-love' ||
    bookingForm.category === 'Love & Relationship';

  const handleSelectPackageForBooking = (service) => {
    setSelectedServiceId(service.id);
    const qCount = service.questionCount || 1;
    setBookingForm((prev) => ({
      ...prev,
      category:
        service.group === 'special-love'
          ? 'Love & Relationship'
          : service.id === 'sp-career'
          ? 'Career & Work'
          : service.id === 'sp-study'
          ? 'Education & Studying'
          : service.id === 'sp-friendship'
          ? 'Friendship'
          : prev.category,
      questions: Array.from({ length: qCount }, (_, i) => prev.questions[i] || '')
    }));
    navigateToPage('book');
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!bookingForm.customerName.trim())
      errs.customerName = lang === 'vi' ? 'Vui lòng nhập họ tên của bạn' : 'Full name is required';
    if (!bookingForm.dob)
      errs.dob = lang === 'vi' ? 'Vui lòng chọn ngày sinh' : 'Date of birth is required';
    if (!bookingForm.email.trim() || !bookingForm.email.includes('@'))
      errs.email = lang === 'vi' ? 'Vui lòng nhập email hợp lệ' : 'Valid email is required';
    if (!bookingForm.phone.trim())
      errs.phone = lang === 'vi' ? 'Vui lòng nhập SĐT / Zalo' : 'Phone number is required';

    if (selectedService.group === 'individual') {
      const requiredCount = selectedService.questionCount || 1;
      const validQs = bookingForm.questions.slice(0, requiredCount).filter((q) => q.trim());
      if (validQs.length < requiredCount) {
        errs.questions =
          lang === 'vi'
            ? `Vui lòng nhập đầy đủ ${requiredCount} câu hỏi của gói đã chọn`
            : `Please enter all ${requiredCount} question(s) included in your package`;
      }
    } else if (selectedService.group === 'time') {
      if (!bookingForm.questions[0]?.trim()) {
        errs.questions =
          lang === 'vi'
            ? 'Vui lòng mô tả chủ đề bạn muốn trao đổi trong buổi xem'
            : 'Please describe the topic you wish to discuss';
      }
      if (!bookingForm.preferredTime.trim()) {
        errs.preferredTime =
          lang === 'vi' ? 'Vui lòng chọn khung giờ mong muốn' : 'Please select a preferred appointment time';
      }
    } else {
      if (!bookingForm.questions[0]?.trim()) {
        errs.questions =
          lang === 'vi'
            ? 'Vui lòng chia sẻ câu hỏi hoặc bối cảnh hiện tại của bạn'
            : 'Please share your question or current situation';
      }
    }

    if (isLoveCategory && !bookingForm.person2Name.trim()) {
      errs.person2Name =
        lang === 'vi' ? 'Vui lòng nhập tên / biệt danh của người ấy' : 'Please enter Person 2’s name';
    }

    setFormErrors(errs);
    if (Object.keys(errs).length > 0) {
      showToast(
        lang === 'vi'
          ? 'Vui lòng kiểm tra lại các thông tin bắt buộc được đánh dấu đỏ.'
          : 'Please complete all highlighted required fields.'
      );
      return;
    }

    const nextNumber = String(orders.length + 1).padStart(4, '0');
    const orderId = `BT2026${nextNumber}`;
    const newOrder = {
      id: orderId,
      orderNumber: orderId,
      createdAt: new Date().toLocaleString('vi-VN'),
      customerName: bookingForm.customerName.trim(),
      dob: bookingForm.dob,
      email: bookingForm.email.trim(),
      phone: bookingForm.phone.trim(),
      contactMethod: bookingForm.contactMethod,
      serviceId: selectedService.id,
      serviceNameVi: selectedService.nameVi,
      serviceNameEn: selectedService.nameEn,
      category: bookingForm.category,
      amount: selectedService.price,
      transferDesc: `BRIANNA ${orderId}`,
      status: 'PENDING_PAYMENT',
      questions: bookingForm.questions.filter((q) => q.trim()),
      preferredTime: bookingForm.preferredTime,
      person2: isLoveCategory
        ? {
            name: bookingForm.person2Name.trim(),
            dob: bookingForm.person2Dob,
            status: bookingForm.person2Status
          }
        : null,
      additionalInfo: bookingForm.additionalInfo.trim(),
      receiptPreview: null,
      receiptFileName: '',
      readingResult: null
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActivePaymentOrderId(orderId);
    setReceiptPreview(null);
    setReceiptFileName('');
    setQrImgSrc('/ck.jpg');
    navigateToPage('payment');
    showToast(
      lang === 'vi'
        ? `Đã tạo đơn hàng ${orderId}! Vui lòng chuyển khoản VietQR để xác nhận.`
        : `Order ${orderId} created! Complete VietQR payment below.`
    );
  };

  const activePaymentOrder = useMemo(
    () => orders.find((o) => o.id === activePaymentOrderId) || orders[0],
    [orders, activePaymentOrderId]
  );

  const handleCopyText = (text, label) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    showToast(lang === 'vi' ? `Đã sao chép ${label}: ${text}` : `Copied ${label}: ${text}`);
  };

  const handleReceiptFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReceiptFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setReceiptPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUploadReceiptSubmit = () => {
    if (!activePaymentOrder || !receiptPreview) {
      showToast(
        lang === 'vi'
          ? 'Vui lòng chọn ảnh hoặc file PDF hóa đơn chuyển khoản trước.'
          : 'Please select your receipt image or PDF first.'
      );
      return;
    }
    setOrders((prev) =>
      prev.map((o) =>
        o.id === activePaymentOrder.id
          ? {
              ...o,
              status: 'PAYMENT_UNDER_REVIEW',
              receiptPreview,
              receiptFileName
            }
          : o
      )
    );
    showToast(
      lang === 'vi'
        ? 'Đã tải lên hóa đơn! Đơn hàng chuyển sang trạng thái ĐANG XÁC MINH BILL.'
        : 'Receipt uploaded! Order status updated to PAYMENT UNDER REVIEW.'
    );
    navigateToPage('dashboard');
  };

  // ==========================================================================
  // DASHBOARD & ADMIN MANAGEMENT STATE
  // ==========================================================================
  const [dashboardMode, setDashboardMode] = useState('customer'); // 'customer' | 'admin'
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [adminStatusFilter, setAdminStatusFilter] = useState('ALL');
  const [receiptModalOrder, setReceiptModalOrder] = useState(null);
  const [deliverModalOrder, setDeliverModalOrder] = useState(null);
  const [deliverCardIds, setDeliverCardIds] = useState([2, 17, 6]);
  const [deliverTextVi, setDeliverTextVi] = useState('');
  const [deliverTextEn, setDeliverTextEn] = useState('');

  const handleAdminUnlock = (e) => {
    e.preventDefault();
    const cleaned = adminPassInput.trim().toUpperCase();
    if (cleaned === 'BRIANNA2026' || cleaned === HOTLINE) {
      setIsAdminUnlocked(true);
      setAdminModalOpen(false);
      setAdminPassError(false);
      setAdminPassInput('');
      setDashboardMode('admin');
      navigateToPage('dashboard');
      showToast(
        lang === 'vi'
          ? 'Chào mừng Admin Brianna Tarot! Đã mở quyền quản trị hệ thống.'
          : 'Welcome Admin Brianna Tarot! Full management unlocked.'
      );
    } else {
      setAdminPassError(true);
    }
  };

  const handleAdminUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
    showToast(
      lang === 'vi'
        ? `Đã cập nhật trạng thái đơn ${orderId} → ${ORDER_STATUS_META[newStatus]?.vi || newStatus}`
        : `Updated order ${orderId} → ${newStatus}`
    );
  };

  const handleAdminDeliverReading = (e) => {
    e.preventDefault();
    if (!deliverModalOrder) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === deliverModalOrder.id
          ? {
              ...o,
              status: 'COMPLETED',
              readingResult: {
                deliveredAt: new Date().toLocaleString('vi-VN'),
                cards: deliverCardIds.map((cid) => ({ cardId: Number(cid), isReversed: false })),
                interpretationVi:
                  deliverTextVi.trim() ||
                  'Cảm ơn bạn đã tin tưởng Brianna Tarot. Năng lượng trải bài cho thấy sự chữa lành và rõ ràng đang dần mở ra trong hành trình của bạn.',
                interpretationEn:
                  deliverTextEn.trim() ||
                  'Thank you for trusting Brianna Tarot. Your spread reveals steady healing and clarity unfolding on your path.'
              }
            }
          : o
      )
    );
    setDeliverModalOrder(null);
    showToast(
      lang === 'vi'
        ? `Đã gửi kết quả trải bài cho đơn ${deliverModalOrder.id}!`
        : `Delivered Tarot reading for order ${deliverModalOrder.id}!`
    );
  };

  // ==========================================================================
  // HYBRID LIGHT & DARK THEME HELPERS
  // ==========================================================================
  const isDarkPage = toneMode === 'dark';
  const pageSurfaceClass = isDarkPage
    ? 'bg-[#141118] text-[#F6F0E8]'
    : 'bg-[#F6F0E8] text-[#2B211C]';

  const cardSurfaceClass = isDarkPage
    ? 'bg-[#1E1924] border-[#D8A3A6]/20 text-[#F6F0E8]'
    : 'bg-[#FBF8F4] border-[#A87654]/20 text-[#2B211C]';

  const mutedTextClass = isDarkPage ? 'text-[#C8B9B2]' : 'text-[#6D5B52]';

  const renderPricingCards = (groupFilter) => {
    const list = services.filter((s) => s.active && s.group === groupFilter);
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((srv) => (
          <div
            key={srv.id}
            className={`relative rounded-3xl p-6 border transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
              srv.popular
                ? isDarkPage
                  ? 'bg-gradient-to-b from-[#292030] to-[#1D1723] border-[#D8A3A6] shadow-[0_18px_40px_-15px_rgba(216,163,166,0.25)]'
                  : 'bg-gradient-to-b from-[#FFFDF9] to-[#F5E9E2] border-[#A87654] shadow-[0_18px_40px_-15px_rgba(168,118,84,0.22)]'
                : cardSurfaceClass
            }`}
          >
            {srv.popular && (
              <span className="absolute -top-3 right-6 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#D8A3A6] text-[#23191E] shadow-sm">
                {lang === 'vi' ? '✦ Được chọn nhiều' : '✦ Most Popular'}
              </span>
            )}
            <div>
              <h4 className="font-display text-2xl font-bold leading-snug mb-2">
                {lang === 'vi' ? srv.nameVi : srv.nameEn}
              </h4>
              <p className="text-2xl sm:text-3xl font-extrabold tabular-nums text-[#A87654] dark:text-[#E6B89C] mb-3">
                {srv.price.toLocaleString('vi-VN')} <span className="text-sm font-semibold">VND</span>
              </p>
              <p className={`text-sm leading-relaxed mb-5 ${mutedTextClass}`}>
                {lang === 'vi' ? srv.descVi : srv.descEn}
              </p>
              <ul className="space-y-2 mb-6">
                {(lang === 'vi' ? srv.detailsVi : srv.detailsEn).map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#A87654] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => handleSelectPackageForBooking(srv)}
              className={`w-full py-3 px-5 rounded-full font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${
                srv.popular
                  ? 'bg-[#A87654] hover:bg-[#8E6142] text-[#FBF8F4] shadow-md'
                  : isDarkPage
                  ? 'bg-[#D8A3A6]/20 hover:bg-[#D8A3A6] text-[#F6F0E8] hover:text-[#23191E]'
                  : 'bg-[#2B211C] hover:bg-[#A87654] text-[#FBF8F4]'
              }`}
            >
              <span>{lang === 'vi' ? 'Chọn gói này' : 'Select Package'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 relative pb-20 md:pb-0 ${pageSurfaceClass}`}>
      {/* Google Fonts for Modern Youthful Vietnamese Typography */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap');
        .font-sans { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; -webkit-font-smoothing: antialiased; }
        .font-display { font-family: 'Playfair Display', Georgia, serif; letter-spacing: -0.015em; }
        .font-script { font-family: 'Caveat', cursive; }
      `}</style>

      {/* Ambient Atmosphere (GPU-composited lightweight gradients) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden transform-gpu">
        <div
          className="absolute -top-32 -right-24 w-[480px] h-[480px] rounded-full opacity-30 blur-2xl"
          style={{
            background:
              toneMode === 'dark'
                ? 'radial-gradient(circle, #6C4A66 0%, transparent 72%)'
                : 'radial-gradient(circle, #F2D8DA 0%, transparent 70%)'
          }}
        />
        <div
          className="absolute top-[42%] -left-28 w-[420px] h-[420px] rounded-full opacity-25 blur-2xl"
          style={{
            background:
              toneMode === 'dark'
                ? 'radial-gradient(circle, #4B375E 0%, transparent 72%)'
                : 'radial-gradient(circle, #EADBC8 0%, transparent 70%)'
          }}
        />
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 right-4 z-50 max-w-sm px-4 py-3 rounded-2xl bg-[#2B211C] text-[#FBF8F4] border border-[#D8A3A6]/40 shadow-2xl flex items-center gap-2.5 text-sm">
          <Sparkles className="w-4 h-4 text-[#D8A3A6] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* ====================================================================
          HEADER NAVIGATION BAR
          ==================================================================== */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors ${
          isDarkPage
            ? 'bg-[#141118]/90 border-[#D8A3A6]/15'
            : 'bg-[#F6F0E8]/90 border-[#A87654]/15'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-2.5 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => navigateToPage('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <BriannaButterflyAvatar size={44} darkBg={isDarkPage} />
            <div>
              <span className="font-script text-2xl sm:text-[26px] leading-none block text-[#A87654] dark:text-[#E6B89C]">
                Brianna tarot
              </span>
              <span className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${mutedTextClass}`}>
                TAROT BRIANNA
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-medium">
            {[
              { id: 'home', vi: 'Trang chủ', en: 'Home' },
              { id: 'services', vi: 'Dịch vụ Tarot', en: 'Services' },
              { id: 'pricing', vi: 'Bảng giá', en: 'Price List' },
              { id: 'reading', vi: 'Trải bài Tarot', en: 'Tarot Reading' },
              { id: 'library', vi: 'Thư viện 78 lá', en: '78 Cards' },
              { id: 'book', vi: 'Đặt lịch', en: 'Book a Reading' },
              { id: 'dashboard', vi: 'Đơn hàng', en: 'Orders' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToPage(item.id)}
                className={`px-3 py-2 rounded-full transition-all cursor-pointer ${
                  activePage === item.id
                    ? 'bg-[#D8A3A6]/25 text-[#A87654] dark:text-[#F2C3C6] font-bold'
                    : 'hover:bg-[#A87654]/10'
                }`}
              >
                {lang === 'vi' ? item.vi : item.en}
              </button>
            ))}
          </nav>

          {/* Right Controls: Hybrid Tone Switcher, Language Switcher, Book CTA */}
          <div className="flex items-center gap-2">
            {/* Hybrid Light / Dark Switcher */}
            <div
              className={`hidden sm:flex items-center p-1 rounded-full border text-[11px] font-semibold ${
                isDarkPage
                  ? 'bg-[#1E1924] border-[#D8A3A6]/25'
                  : 'bg-[#FBF8F4] border-[#A87654]/25'
              }`}
              title="Chuyển tông Sáng / Sáng–Tối / Tối"
            >
              <button
                type="button"
                onClick={() => setToneMode('light')}
                className={`px-2 py-1 rounded-full cursor-pointer transition-all ${
                  toneMode === 'light' ? 'bg-[#A87654] text-white' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setToneMode('hybrid')}
                className={`px-2.5 py-1 rounded-full cursor-pointer transition-all ${
                  toneMode === 'hybrid' ? 'bg-[#D8A3A6] text-[#23191E]' : 'opacity-70 hover:opacity-100'
                }`}
              >
                {lang === 'vi' ? 'Sáng–Tối' : 'Hybrid'}
              </button>
              <button
                type="button"
                onClick={() => setToneMode('dark')}
                className={`px-2 py-1 rounded-full cursor-pointer transition-all ${
                  toneMode === 'dark' ? 'bg-[#6C4A66] text-white' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bilingual Switcher VI | EN */}
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))}
              className={`px-3 py-1.5 rounded-full border text-xs font-bold cursor-pointer transition-all ${
                isDarkPage
                  ? 'bg-[#1E1924] border-[#D8A3A6]/30 text-[#E6B89C]'
                  : 'bg-[#FBF8F4] border-[#A87654]/30 text-[#2B211C]'
              }`}
            >
              {lang === 'vi' ? 'VI | EN' : 'EN | VI'}
            </button>

            {/* Primary Book Now CTA */}
            <button
              type="button"
              onClick={() => navigateToPage('book')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#A87654] hover:bg-[#8E6142] text-[#FBF8F4] text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'vi' ? 'Đặt lịch ngay' : 'Book Now'}</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-full border border-[#A87654]/25 cursor-pointer"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden px-4 pt-2 pb-5 border-t space-y-2 ${
              isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/15' : 'bg-[#F6F0E8] border-[#A87654]/15'
            }`}
          >
            {[
              { id: 'home', vi: 'Trang chủ', en: 'Home' },
              { id: 'services', vi: 'Dịch vụ Tarot', en: 'Services' },
              { id: 'pricing', vi: 'Bảng giá', en: 'Price List' },
              { id: 'reading', vi: 'Trải bài Tarot tự động', en: 'Automated Tarot Reading' },
              { id: 'library', vi: 'Thư viện 78 lá bài', en: '78-Card Library' },
              { id: 'book', vi: 'Đặt lịch Reader 1:1', en: 'Book 1:1 Reading' },
              { id: 'dashboard', vi: 'Tra cứu đơn & Admin', en: 'Orders & Admin' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToPage(item.id)}
                className="block w-full text-left px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#A87654]/10 cursor-pointer"
              >
                {lang === 'vi' ? item.vi : item.en}
              </button>
            ))}
            <div className="pt-2 flex items-center gap-2 px-2">
              <button
                type="button"
                onClick={() => setToneMode('light')}
                className={`flex-1 py-2 rounded-full text-xs font-bold border ${
                  toneMode === 'light' ? 'bg-[#A87654] text-white' : ''
                }`}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => setToneMode('hybrid')}
                className={`flex-1 py-2 rounded-full text-xs font-bold border ${
                  toneMode === 'hybrid' ? 'bg-[#D8A3A6] text-[#23191E]' : ''
                }`}
              >
                Sáng–Tối
              </button>
              <button
                type="button"
                onClick={() => setToneMode('dark')}
                className={`flex-1 py-2 rounded-full text-xs font-bold border ${
                  toneMode === 'dark' ? 'bg-[#6C4A66] text-white' : ''
                }`}
              >
                Dark
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          MAIN PAGE CONTENT SWITCHER
          ==================================================================== */}
      <main className="relative z-10">
        {/* ------------------------------------------------------------------
            1. HOMEPAGE (HYBRID LIGHT & DARK BANDS)
            ------------------------------------------------------------------ */}
        {activePage === 'home' && (
          <div>
            {/* HERO SECTION (WARM DAYLIGHT OAT-CREAM OR DARK BY TOGGLE) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-16 lg:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D8A3A6]/20 border border-[#D8A3A6]/40 text-xs font-bold tracking-wide text-[#A87654] dark:text-[#F2C3C6]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'vi'
                        ? 'Listen to Your Intuition, Discover Your Answers.'
                        : 'Listen to Your Intuition, Discover Your Answers.'}
                    </span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12]">
                    {lang === 'vi'
                      ? 'Vũ Trụ Luôn Có Những Thông Điệp Dành Cho Bạn'
                      : 'The Universe Always Holds Messages Meant For You'}
                  </h1>

                  <p className={`text-base sm:text-lg leading-relaxed max-w-2xl ${mutedTextClass}`}>
                    {lang === 'vi'
                      ? 'Khám phá những điều ẩn sâu trong tình cảm, học tập, công việc và hành trình chữa lành của chính bạn cùng không gian Tarot ấm áp tại Brianna Tarot.'
                      : 'Uncover gentle clarity across love, studies, career, and your personal healing journey inside Brianna Tarot’s warm celestial sanctuary.'}
                  </p>

                  {/* Dual Mode CTAs: Automated Free Reading + 1:1 Human Reader Booking */}
                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <button
                      type="button"
                      onClick={() => navigateToPage('reading')}
                      className="px-6 py-3.5 rounded-full bg-[#A87654] hover:bg-[#8E6142] text-[#FBF8F4] font-bold text-sm shadow-lg transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>
                        {lang === 'vi' ? 'Trải bài tự động miễn phí' : 'Free Automated Reading'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateToPage('book')}
                      className={`px-6 py-3.5 rounded-full font-bold text-sm border transition-all cursor-pointer flex items-center gap-2 ${
                        isDarkPage
                          ? 'bg-[#1E1924] border-[#D8A3A6] text-[#F6F0E8] hover:bg-[#D8A3A6] hover:text-[#23191E]'
                          : 'bg-[#FBF8F4] border-[#2B211C] text-[#2B211C] hover:bg-[#2B211C] hover:text-[#FBF8F4]'
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                      <span>
                        {lang === 'vi' ? 'Đặt lịch xem Tarot 1:1' : 'Book 1:1 Human Reader'}
                      </span>
                    </button>
                  </div>

                  {/* Quick Trust Badges */}
                  <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
                    <div>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#A87654] dark:text-[#E6B89C]">
                        78 Lá
                      </p>
                      <p className={`text-xs ${mutedTextClass}`}>
                        {lang === 'vi' ? 'Rider–Waite–Smith 1909' : '1909 RWS Deck'}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#A87654] dark:text-[#E6B89C]">
                        15K+
                      </p>
                      <p className={`text-xs ${mutedTextClass}`}>
                        {lang === 'vi' ? 'Chỉ từ 15.000đ / câu' : 'From 15,000 VND'}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-[#A87654] dark:text-[#E6B89C]">
                        1:1
                      </p>
                      <p className={`text-xs ${mutedTextClass}`}>
                        {lang === 'vi' ? 'Tư vấn riêng tư tận tâm' : 'Private 1:1 Guidance'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Brand Showcase Card */}
                <div className="lg:col-span-5 flex justify-center">
                  <div
                    className={`w-full max-w-md rounded-[32px] p-8 border relative overflow-hidden text-center shadow-xl ${
                      isDarkPage
                        ? 'bg-[#1D1724] border-[#D8A3A6]/25'
                        : 'bg-[#F3EDE6] border-[#A87654]/20'
                    }`}
                  >
                    <BriannaButterflyAvatar size={148} showScript={true} darkBg={isDarkPage} />
                    <p className={`mt-4 text-sm italic ${mutedTextClass}`}>
                      “Listen to Your Intuition, Discover Your Answers.”
                    </p>
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {[17, 6, 19].map((cid) => {
                        const c = FULL_TAROT_DECK[cid];
                        return (
                          <div
                            key={cid}
                            onClick={() => setSelectedCardModal(c)}
                            className="aspect-[2/3.2] cursor-pointer hover:-translate-y-1.5 transition-transform"
                          >
                            <TarotCardFaceSVG card={c} lang={lang} />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* DARK TWILIGHT CONTRAST BAND: DUAL MODE EXPLAINER + ABOUT */}
            <section
              className={`py-16 transition-colors ${
                toneMode === 'light'
                  ? 'bg-[#EFE6DC] text-[#2B211C]'
                  : 'bg-[#17131D] text-[#F6F0E8]'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#D8A3A6]">
                    {lang === 'vi' ? 'HAI TRẢI NGHIỆM TRONG MỘT' : 'TWO EXPERIENCES IN ONE'}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
                    {lang === 'vi'
                      ? 'Chọn Cách Kết Nối Với Vũ Trụ Của Riêng Bạn'
                      : 'Choose How You Connect With Your Intuition'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Option 1: Automated Reading */}
                  <div
                    className={`rounded-3xl p-8 border ${
                      toneMode === 'light'
                        ? 'bg-[#FBF8F4] border-[#A87654]/20'
                        : 'bg-[#211B29] border-[#D8A3A6]/25'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#D8A3A6]/20 flex items-center justify-center text-[#D8A3A6] mb-5">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                      {lang === 'vi'
                        ? '1. Xem Tarot Tự Động (Miễn Phí 24/7)'
                        : '1. Automated Interactive Tarot (Free 24/7)'}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        toneMode === 'light' ? 'text-[#6D5B52]' : 'text-[#C8B9B2]'
                      }`}
                    >
                      {lang === 'vi'
                        ? 'Tự tay xào và chọn bài từ bộ 78 lá Rider–Waite–Smith (1909) với 5 kiểu trải bài từ 1 lá thông điệp ngày mới đến trải bài Tình Cảm, Công Việc và Celtic Cross 10 lá kèm lời giải tổng kết tức thì.'
                        : 'Shuffle and draw from the full 78-card 1909 Rider–Waite–Smith deck across 5 spreads—from a 1-card daily pull to Love, Career, and the 10-card Celtic Cross with instant synthesis.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateToPage('reading')}
                      className="px-5 py-2.5 rounded-full bg-[#D8A3A6] text-[#23191E] font-bold text-xs cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      {lang === 'vi' ? 'Trải bài ngay →' : 'Start Free Spread →'}
                    </button>
                  </div>

                  {/* Option 2: Human Reader Booking */}
                  <div
                    className={`rounded-3xl p-8 border ${
                      toneMode === 'light'
                        ? 'bg-[#FBF8F4] border-[#A87654]/20'
                        : 'bg-[#211B29] border-[#E6B89C]/25'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#A87654]/20 flex items-center justify-center text-[#E6B89C] mb-5">
                      <Heart className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                      {lang === 'vi'
                        ? '2. Đặt Lịch Reader Xem Chuyên Sâu 1:1'
                        : '2. Book a Personal 1:1 Human Reader'}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        toneMode === 'light' ? 'text-[#6D5B52]' : 'text-[#C8B9B2]'
                      }`}
                    >
                      {lang === 'vi'
                        ? 'Trải bài thủ công dành riêng cho câu chuyện của bạn. Chọn gói câu hỏi lẻ từ 15.000đ, gói chủ đề 130.000đ hoặc phiên trò chuyện 15–50 phút, thanh toán VietQR và nhận kết quả chi tiết.'
                        : 'Hand-drawn spreads tailored specifically to your story. Choose individual questions from 15,000 VND, 130,000 VND topic spreads, or 15–50 minute live sessions via VietQR.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateToPage('book')}
                      className="px-5 py-2.5 rounded-full bg-[#A87654] text-[#FBF8F4] font-bold text-xs cursor-pointer hover:bg-[#8E6142] transition-colors"
                    >
                      {lang === 'vi' ? 'Đặt lịch ngay →' : 'Book 1:1 Session →'}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* FEATURED PRICING PREVIEW (LIGHT BAND) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#A87654]">
                    {lang === 'vi' ? 'BẢNG GIÁ MINH BẠCH' : 'TRANSPARENT PRICING'}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">
                    {lang === 'vi'
                      ? 'Các Gói Trải Bài Được Yêu Thích Nhất'
                      : 'Most Requested Tarot Packages'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToPage('pricing')}
                  className="text-sm font-bold text-[#A87654] hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span>{lang === 'vi' ? 'Xem toàn bộ 13 gói dịch vụ' : 'View all 13 packages'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {services
                  .filter((s) => ['q-2', 'sp-love', 'time-30'].includes(s.id))
                  .map((srv) => (
                    <div
                      key={srv.id}
                      className={`rounded-3xl p-6 border flex flex-col justify-between ${cardSurfaceClass}`}
                    >
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-[#D8A3A6]/20 text-[#A87654] dark:text-[#F2C3C6] mb-3">
                          {srv.group === 'individual'
                            ? lang === 'vi'
                              ? 'Câu hỏi lẻ'
                              : 'Individual'
                            : srv.group === 'time'
                            ? lang === 'vi'
                              ? 'Theo thời gian'
                              : 'Timed Session'
                            : lang === 'vi'
                            ? 'Chủ đề chuyên sâu'
                            : 'Special Topic'}
                        </span>
                        <h3 className="font-display text-2xl font-bold mb-2">
                          {lang === 'vi' ? srv.nameVi : srv.nameEn}
                        </h3>
                        <p className="text-2xl font-extrabold tabular-nums text-[#A87654] dark:text-[#E6B89C] mb-3">
                          {srv.price.toLocaleString('vi-VN')} VND
                        </p>
                        <p className={`text-sm leading-relaxed mb-5 ${mutedTextClass}`}>
                          {lang === 'vi' ? srv.descVi : srv.descEn}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectPackageForBooking(srv)}
                        className="w-full py-3 rounded-full bg-[#A87654] hover:bg-[#8E6142] text-[#FBF8F4] font-bold text-sm cursor-pointer transition-colors"
                      >
                        {lang === 'vi' ? 'Đặt gói này' : 'Book This Package'}
                      </button>
                    </div>
                  ))}
              </div>
            </section>

            {/* HOW IT WORKS & REVIEWS (DARK CONTRAST BAND) */}
            <section
              className={`py-16 transition-colors ${
                toneMode === 'light'
                  ? 'bg-[#EFE6DC] text-[#2B211C]'
                  : 'bg-[#17131D] text-[#F6F0E8]'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
                {/* 5 Steps */}
                <div>
                  <div className="text-center max-w-2xl mx-auto mb-10">
                    <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#D8A3A6]">
                      {lang === 'vi' ? 'QUY TRÌNH 5 BƯỚC' : 'HOW IT WORKS'}
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">
                      {lang === 'vi'
                        ? 'Đặt Lịch Xem Tarot Dễ Dàng Trong 2 Phút'
                        : 'Book Your Reading in 5 Simple Steps'}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {[
                      {
                        step: '01',
                        vi: 'Chọn gói dịch vụ',
                        en: 'Choose a Tarot service',
                        subVi: 'Câu hỏi lẻ, theo giờ hoặc chủ đề',
                        subEn: 'Questions, timed, or topic spread'
                      },
                      {
                        step: '02',
                        vi: 'Gửi câu hỏi & thông tin',
                        en: 'Submit your questions',
                        subVi: 'Điền tên, ngày sinh & bối cảnh',
                        subEn: 'Share birthdates & context'
                      },
                      {
                        step: '03',
                        vi: 'Chuyển khoản VietQR',
                        en: 'Make payment',
                        subVi: 'Quét mã Vietcombank chính chủ',
                        subEn: 'Scan official Vietcombank QR'
                      },
                      {
                        step: '04',
                        vi: 'Tải lên hóa đơn (Bill)',
                        en: 'Upload receipt',
                        subVi: 'Xác nhận minh bạch & nhanh chóng',
                        subEn: 'Fast manual verification'
                      },
                      {
                        step: '05',
                        vi: 'Nhận kết quả trải bài',
                        en: 'Receive your reading',
                        subVi: 'Xem trực tiếp trên web hoặc Zalo',
                        subEn: 'Delivered in dashboard & Zalo'
                      }
                    ].map((st) => (
                      <div
                        key={st.step}
                        className={`rounded-2xl p-5 border ${
                          toneMode === 'light'
                            ? 'bg-[#FBF8F4] border-[#A87654]/20'
                            : 'bg-[#211B29] border-[#D8A3A6]/20'
                        }`}
                      >
                        <span className="font-display text-3xl font-bold text-[#D8A3A6]">{st.step}</span>
                        <h4 className="font-bold text-base mt-2 mb-1">
                          {lang === 'vi' ? st.vi : st.en}
                        </h4>
                        <p
                          className={`text-xs ${
                            toneMode === 'light' ? 'text-[#6D5B52]' : 'text-[#C8B9B2]'
                          }`}
                        >
                          {lang === 'vi' ? st.subVi : st.subEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer Reviews */}
                <div>
                  <div className="text-center max-w-2xl mx-auto mb-10">
                    <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#E6B89C]">
                      {lang === 'vi' ? 'CẢM NHẬN KHÁCH HÀNG' : 'CLIENT LOVE'}
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">
                      {lang === 'vi'
                        ? 'Những Chia Sẻ Sau Mỗi Phiên Trải Bài'
                        : 'Stories From Souls Who Visited Brianna'}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className={`rounded-3xl p-6 border ${
                          toneMode === 'light'
                            ? 'bg-[#FBF8F4] border-[#A87654]/20'
                            : 'bg-[#211B29] border-[#D8A3A6]/20'
                        }`}
                      >
                        <div className="flex items-center gap-1 text-[#E6B89C] mb-3">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <p className="text-sm leading-relaxed mb-4 italic">
                          “{lang === 'vi' ? rev.commentVi : rev.commentEn}”
                        </p>
                        <div>
                          <p className="font-bold text-sm">{rev.name}</p>
                          <p className="text-xs text-[#D8A3A6]">{rev.service}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Contact Band */}
                <div
                  className={`rounded-3xl p-8 border flex flex-col md:flex-row items-center justify-between gap-6 ${
                    toneMode === 'light'
                      ? 'bg-[#FBF8F4] border-[#A87654]/25'
                      : 'bg-[#211B29] border-[#D8A3A6]/25'
                  }`}
                >
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#D8A3A6]">
                      {lang === 'vi' ? 'LIÊN HỆ TRỰC TIẾP' : 'DIRECT CONTACT'}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                      {lang === 'vi'
                        ? 'Cần Tư Vấn Chọn Gói Phù Hợp? Nhắn Cho Brianna Nhé!'
                        : 'Need Help Choosing a Spread? Reach Out Anytime!'}
                    </h3>
                    <p
                      className={`text-sm mt-1 ${
                        toneMode === 'light' ? 'text-[#6D5B52]' : 'text-[#C8B9B2]'
                      }`}
                    >
                      Hotline / Zalo: <strong className="tabular-nums">{HOTLINE_DISPLAY}</strong> • Website:{' '}
                      <strong>{DOMAIN_MAIN}</strong>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`tel:${HOTLINE}`}
                      className="px-5 py-3 rounded-full bg-[#A87654] text-[#FBF8F4] font-bold text-xs flex items-center gap-2 hover:bg-[#8E6142] transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Gọi / Zalo {HOTLINE_DISPLAY}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => navigateToPage('book')}
                      className="px-5 py-3 rounded-full bg-[#D8A3A6] text-[#23191E] font-bold text-xs cursor-pointer"
                    >
                      {lang === 'vi' ? 'Đặt lịch ngay' : 'Book Now'}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ------------------------------------------------------------------
            2. SERVICES & COMPLETE PRICE LIST PAGE
            ------------------------------------------------------------------ */}
        {(activePage === 'services' || activePage === 'pricing') && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#A87654]">
                {lang === 'vi' ? 'DỊCH VỤ & BẢNG GIÁ CHÍNH THỨC' : 'OFFICIAL SERVICES & PRICE LIST'}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
                {lang === 'vi'
                  ? 'Bảng Giá Trải Bài Tại Brianna Tarot'
                  : 'Brianna Tarot Consultation Menu'}
              </h1>
              <p className={`text-sm sm:text-base mt-3 ${mutedTextClass}`}>
                {lang === 'vi'
                  ? 'Tất cả mức giá được niêm yết bằng Việt Nam Đồng (VND). Chọn gói phù hợp để điền câu hỏi và đặt lịch ngay.'
                  : 'All prices are listed in Vietnamese Dong (VND). Select any package to submit your questions and book.'}
              </p>
            </div>

            {/* A. INDIVIDUAL QUESTIONS */}
            <div className="space-y-5">
              <div className="border-b border-[#A87654]/20 pb-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  {lang === 'vi'
                    ? 'A. Gói Câu Hỏi Lẻ (15.000đ – 89.000đ)'
                    : 'A. Individual Questions (15,000 – 89,000 VND)'}
                </h2>
              </div>
              {renderPricingCards('individual')}
            </div>

            {/* B. TIME-BASED PACKAGES */}
            <div className="space-y-5">
              <div className="border-b border-[#A87654]/20 pb-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  {lang === 'vi'
                    ? 'B. Gói Trải Bài Theo Thời Gian (15 – 50 Phút)'
                    : 'B. Time-Based Consultation Packages (15 – 50 Mins)'}
                </h2>
              </div>
              {renderPricingCards('time')}
            </div>

            {/* C1. SPECIAL TOPIC – LOVE & RELATIONSHIP (130,000 VND) */}
            <div className="space-y-5">
              <div className="border-b border-[#A87654]/20 pb-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  {lang === 'vi'
                    ? 'C1. Gói Chủ Đề Tình Cảm – Đồng Giá 130.000 VND'
                    : 'C1. Love & Relationship Topic Packages – 130,000 VND Each'}
                </h2>
              </div>
              {renderPricingCards('special-love')}
            </div>

            {/* C2. SPECIAL TOPIC – LIFE & DEVELOPMENT (130,000 VND) */}
            <div className="space-y-5">
              <div className="border-b border-[#A87654]/20 pb-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  {lang === 'vi'
                    ? 'C2. Gói Chủ Đề Cuộc Sống & Phát Triển – Đồng Giá 130.000 VND'
                    : 'C2. Life & Personal Development Packages – 130,000 VND Each'}
                </h2>
              </div>
              {renderPricingCards('special-life')}
            </div>
          </section>
        )}

        {/* ------------------------------------------------------------------
            3. AUTOMATED INTERACTIVE TAROT READING (FREE)
            ------------------------------------------------------------------ */}
        {activePage === 'reading' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#A87654]">
                {lang === 'vi'
                  ? 'TRẢI BÀI TAROT TỰ ĐỘNG • BỘ BÀI RIDER–WAITE–SMITH (1909)'
                  : 'AUTOMATED TAROT READING • 1909 RIDER–WAITE–SMITH DECK'}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
                {lang === 'vi'
                  ? 'Tĩnh Tâm, Đặt Câu Hỏi & Rút Lá Bài Của Bạn'
                  : 'Center Your Energy, Set Your Intention & Draw'}
              </h1>
              <p className={`text-sm sm:text-base mt-2 ${mutedTextClass}`}>
                {lang === 'vi'
                  ? 'Hít thở sâu 3 nhịp, tập trung vào điều bạn đang băn khoăn và chọn kiểu trải bài bên dưới.'
                  : 'Take three slow breaths, focus on your question, and select your preferred spread below.'}
              </p>
            </div>

            {/* Spread Selector & Intention Input */}
            <div className={`rounded-3xl p-6 sm:p-8 border space-y-6 ${cardSurfaceClass}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {SPREAD_TYPES.map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => triggerShuffleDeck(sp.id)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      selectedSpreadId === sp.id
                        ? 'bg-[#A87654] text-[#FBF8F4] border-[#A87654] shadow-md'
                        : 'border-[#A87654]/20 hover:border-[#A87654]'
                    }`}
                  >
                    <p className="font-bold text-sm">{lang === 'vi' ? sp.nameVi : sp.nameEn}</p>
                    <p className="text-[11px] opacity-80 mt-1">
                      {sp.count} {lang === 'vi' ? 'lá bài' : 'card(s)'}
                    </p>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    {lang === 'vi' ? 'Chủ đề năng lượng' : 'Energy Focus'}
                  </label>
                  <select
                    value={readingCategoryTag}
                    onChange={(e) => setReadingCategoryTag(e.target.value)}
                    className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                      isDarkPage
                        ? 'bg-[#141118] border-[#D8A3A6]/25 text-[#F6F0E8]'
                        : 'bg-white border-[#A87654]/25 text-[#2B211C]'
                    }`}
                  >
                    <option value="Tình cảm / Love">Tình cảm / Love</option>
                    <option value="Công việc & Sự nghiệp / Career">Công việc & Sự nghiệp / Career</option>
                    <option value="Học tập / Studying">Học tập / Studying</option>
                    <option value="Thông điệp tổng quan / General">Thông điệp tổng quan / General</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    {lang === 'vi'
                      ? 'Câu hỏi hoặc điều bạn đang nghĩ tới (tùy chọn)'
                      : 'Your Question or Intention (optional)'}
                  </label>
                  <input
                    type="text"
                    value={readingIntention}
                    onChange={(e) => setReadingIntention(e.target.value)}
                    placeholder={
                      lang === 'vi'
                        ? 'Ví dụ: Mối quan hệ hiện tại của mình sẽ tiến triển ra sao?'
                        : 'E.g., How will my current connection unfold?'
                    }
                    className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                      isDarkPage
                        ? 'bg-[#141118] border-[#D8A3A6]/25 text-[#F6F0E8]'
                        : 'bg-white border-[#A87654]/25 text-[#2B211C]'
                    }`}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-sm font-semibold text-[#A87654] dark:text-[#E6B89C]">
                  {revealedCards.length > 0
                    ? lang === 'vi'
                      ? `✦ Đã mở đủ ${currentSpread.count} lá bài cho trải bài của bạn`
                      : `✦ Revealed all ${currentSpread.count} card(s) for your spread`
                    : lang === 'vi'
                    ? `Hãy chọn ${currentSpread.count - pickedIndices.length} lá bài úp bên dưới (đã chọn ${pickedIndices.length}/${currentSpread.count})`
                    : `Pick ${currentSpread.count - pickedIndices.length} face-down card(s) below (${pickedIndices.length}/${currentSpread.count})`}
                </p>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => triggerShuffleDeck(selectedSpreadId)}
                    className="px-4 py-2.5 rounded-full border border-[#A87654]/35 text-xs font-bold cursor-pointer hover:bg-[#A87654]/10"
                  >
                    {lang === 'vi' ? 'Xào lại bộ bài' : 'Shuffle Deck'}
                  </button>
                  <button
                    type="button"
                    onClick={handleInstantDraw}
                    className="px-4 py-2.5 rounded-full bg-[#D8A3A6] text-[#23191E] text-xs font-bold cursor-pointer hover:opacity-90"
                  >
                    {lang === 'vi' ? 'Rút nhanh ngẫu nhiên' : 'Quick Auto Draw'}
                  </button>
                </div>
              </div>
            </div>

            {/* Face-Down Card Deck Selection Grid */}
            {revealedCards.length === 0 && (
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-11 gap-2.5 sm:gap-3">
                {shuffledDeck.slice(0, 22).map((c, idx) => {
                  const isPicked = pickedIndices.includes(idx);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handlePickCardFromFan(idx)}
                      className="aspect-[2/3.2] w-full cursor-pointer focus:outline-none transition-transform hover:-translate-y-1.5"
                    >
                      <TarotCardBackSVG isSelected={isPicked} />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Revealed Spread Cards & Detailed Interpretations */}
            {revealedCards.length > 0 && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                  {revealedCards.map((item, idx) => (
                    <div
                      key={idx}
                      className={`rounded-3xl p-5 border flex flex-col justify-between ${cardSurfaceClass}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#A87654] dark:text-[#E6B89C]">
                            {lang === 'vi' ? item.positionVi : item.positionEn}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              item.isReversed
                                ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                                : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            }`}
                          >
                            {item.isReversed
                              ? lang === 'vi'
                                ? 'Ngược'
                                : 'Reversed'
                              : lang === 'vi'
                              ? 'Xuôi'
                              : 'Upright'}
                          </span>
                        </div>

                        <div
                          onClick={() => setSelectedCardModal(item.card)}
                          className="w-36 sm:w-40 mx-auto aspect-[2/3.3] my-3 cursor-pointer hover:scale-105 transition-transform"
                        >
                          <TarotCardFaceSVG
                            card={item.card}
                            isReversed={item.isReversed}
                            lang={lang}
                          />
                        </div>

                        <h3 className="font-display text-xl font-bold text-center mt-2">
                          {lang === 'vi' ? item.card.vi : item.card.en}
                        </h3>
                        <p className={`text-xs text-center mb-3 ${mutedTextClass}`}>{item.card.en}</p>

                        <p className="text-xs sm:text-sm leading-relaxed">
                          {lang === 'vi'
                            ? item.isReversed
                              ? item.card.revVi
                              : item.card.upVi
                            : item.isReversed
                            ? item.card.revEn
                            : item.card.upEn}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedCardModal(item.card)}
                        className="mt-4 w-full py-2 rounded-full border border-[#A87654]/30 text-xs font-bold hover:bg-[#A87654]/10 cursor-pointer"
                      >
                        {lang === 'vi' ? 'Xem chi tiết Tình cảm & Sự nghiệp' : 'Love & Career Details'}
                      </button>
                    </div>
                  ))}
                </div>

                {/* OVERALL READING SYNTHESIS BOX */}
                {synthesizedReading && (
                  <div
                    className={`rounded-[32px] p-6 sm:p-8 border shadow-lg space-y-5 ${
                      isDarkPage
                        ? 'bg-gradient-to-br from-[#261D30] to-[#1A1522] border-[#D8A3A6]/40'
                        : 'bg-gradient-to-br from-[#FFFDF9] to-[#F3E7DF] border-[#A87654]/35'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Sparkles className="w-5 h-5 text-[#A87654] dark:text-[#E6B89C]" />
                        <h3 className="font-display text-2xl sm:text-3xl font-bold">
                          {lang === 'vi'
                            ? 'Lời Luận Giải Tổng Kết Cả Trải Bài'
                            : 'Overall Reading Synthesis'}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs font-bold">
                        <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                          {lang === 'vi'
                            ? `${synthesizedReading.uprightCount} Lá Xuôi`
                            : `${synthesizedReading.uprightCount} Upright`}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300">
                          {lang === 'vi'
                            ? `${synthesizedReading.reversedCount} Lá Ngược`
                            : `${synthesizedReading.reversedCount} Reversed`}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#A87654]/15 text-[#A87654] dark:text-[#E6B89C]">
                          {synthesizedReading.majorCount} Major Arcana
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed">
                      {lang === 'vi' ? synthesizedReading.narrativeVi : synthesizedReading.narrativeEn}
                    </p>

                    <div
                      className={`p-4 rounded-2xl border text-sm font-medium ${
                        isDarkPage
                          ? 'bg-[#141118]/70 border-[#D8A3A6]/25 text-[#F2C3C6]'
                          : 'bg-[#FBF8F4] border-[#A87654]/25 text-[#2B211C]'
                      }`}
                    >
                      {lang === 'vi' ? synthesizedReading.takeawayVi : synthesizedReading.takeawayEn}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className={`text-xs ${mutedTextClass}`}>
                        {lang === 'vi'
                          ? 'Muốn Reader trải bài riêng và giải đáp sâu từng câu hỏi của bạn?'
                          : 'Want a personal 1:1 human Reader to dive deeper into your exact situation?'}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigateToPage('book')}
                        className="px-5 py-2.5 rounded-full bg-[#A87654] hover:bg-[#8E6142] text-[#FBF8F4] font-bold text-xs cursor-pointer"
                      >
                        {lang === 'vi'
                          ? 'Đặt lịch Reader xem chuyên sâu 1:1 →'
                          : 'Book 1:1 Human Reader →'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* ------------------------------------------------------------------
            4. 78-CARD RIDER-WAITE-SMITH TAROT LIBRARY
            ------------------------------------------------------------------ */}
        {activePage === 'library' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#A87654]">
                {lang === 'vi' ? 'BÁCH KHOA 78 LÁ BÀI TAROT' : '78-CARD RIDER–WAITE–SMITH ARCHIVE'}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
                {lang === 'vi'
                  ? 'Thư Viện Bộ Bài Rider–Waite–Smith (1909)'
                  : 'Complete 1909 Rider–Waite–Smith Library'}
              </h1>
              <p className={`text-sm mt-2 ${mutedTextClass}`}>
                {lang === 'vi'
                  ? 'Nhấn vào từng lá bài để lật 3D hoặc xem ý nghĩa Xuôi, Ngược, Tình cảm và Sự nghiệp.'
                  : 'Click any card to flip or inspect Upright, Reversed, Love, and Career meanings.'}
              </p>
            </div>

            {/* Filter Tabs & Search */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'ALL', vi: 'Tất cả (78)', en: 'All (78)' },
                  { id: 'Major', vi: 'Ẩn Chính (22)', en: 'Major (22)' },
                  { id: 'Wands', vi: 'Bộ Gậy (14)', en: 'Wands (14)' },
                  { id: 'Cups', vi: 'Bộ Cốc (14)', en: 'Cups (14)' },
                  { id: 'Swords', vi: 'Bộ Kiếm (14)', en: 'Swords (14)' },
                  { id: 'Pentacles', vi: 'Bộ Tiền (14)', en: 'Pentacles (14)' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLibraryFilter(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-all ${
                      libraryFilter === tab.id
                        ? 'bg-[#A87654] text-[#FBF8F4]'
                        : isDarkPage
                        ? 'bg-[#1E1924] border border-[#D8A3A6]/20'
                        : 'bg-[#FBF8F4] border border-[#A87654]/20'
                    }`}
                  >
                    {lang === 'vi' ? tab.vi : tab.en}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
                <input
                  type="text"
                  value={librarySearch}
                  onChange={(e) => setLibrarySearch(e.target.value)}
                  placeholder={lang === 'vi' ? 'Tìm tên lá bài...' : 'Search card name...'}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-full border text-xs outline-none ${
                    isDarkPage
                      ? 'bg-[#1E1924] border-[#D8A3A6]/25 text-[#F6F0E8]'
                      : 'bg-[#FBF8F4] border-[#A87654]/25 text-[#2B211C]'
                  }`}
                />
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
              {filteredLibraryDeck.map((card) => {
                const isFlippedBack = !!flippedLibraryCards[card.id];
                return (
                  <div
                    key={card.id}
                    className={`rounded-2xl p-3 border flex flex-col justify-between transition-all hover:-translate-y-1 ${cardSurfaceClass}`}
                  >
                    <div
                      onClick={() =>
                        setFlippedLibraryCards((prev) => ({
                          ...prev,
                          [card.id]: !prev[card.id]
                        }))
                      }
                      className="aspect-[2/3.3] w-full cursor-pointer"
                      title={lang === 'vi' ? 'Nhấn để lật mặt sau/trước' : 'Click to flip card'}
                    >
                      {isFlippedBack ? (
                        <TarotCardBackSVG />
                      ) : (
                        <TarotCardFaceSVG card={card} lang={lang} />
                      )}
                    </div>

                    <div className="mt-2.5 text-center">
                      <p className="font-bold text-xs truncate">
                        {lang === 'vi' ? card.vi : card.en}
                      </p>
                      <p className={`text-[10px] truncate ${mutedTextClass}`}>{card.en}</p>
                      <button
                        type="button"
                        onClick={() => setSelectedCardModal(card)}
                        className="mt-2 w-full py-1.5 rounded-full bg-[#D8A3A6]/20 hover:bg-[#D8A3A6] text-[#A87654] dark:text-[#F2C3C6] hover:text-[#23191E] text-[11px] font-bold cursor-pointer transition-colors"
                      >
                        {lang === 'vi' ? 'Luận giải' : 'Meaning'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ------------------------------------------------------------------
            5. 1:1 HUMAN READER BOOKING FORM PAGE
            ------------------------------------------------------------------ */}
        {activePage === 'book' && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#A87654]">
                {lang === 'vi' ? 'ĐẶT LỊCH XEM TAROT 1:1' : 'BOOK A 1:1 TAROT CONSULTATION'}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
                {lang === 'vi'
                  ? 'Gửi Câu Hỏi & Thông Tin Trải Bài'
                  : 'Submit Your Questions & Booking Details'}
              </h1>
              <p className={`text-sm mt-2 ${mutedTextClass}`}>
                {lang === 'vi'
                  ? 'Thông tin của bạn được bảo mật tuyệt đối. Sau khi gửi form, hệ thống sẽ hiển thị mã VietQR Vietcombank để hoàn tất đơn.'
                  : 'Your personal details are kept strictly private. After submitting, you will proceed to Vietcombank VietQR checkout.'}
              </p>
            </div>

            <form
              onSubmit={handleBookingSubmit}
              className={`rounded-[32px] p-6 sm:p-10 border space-y-8 shadow-lg ${cardSurfaceClass}`}
            >
              {/* Package Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#A87654] mb-2">
                  {lang === 'vi' ? '1. Chọn gói dịch vụ Tarot' : '1. Select Tarot Package'}
                </label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => {
                    const srv = services.find((s) => s.id === e.target.value);
                    if (srv) handleSelectPackageForBooking(srv);
                  }}
                  className={`w-full px-4 py-3.5 rounded-2xl border text-sm font-semibold outline-none ${
                    isDarkPage
                      ? 'bg-[#141118] border-[#D8A3A6]/30 text-[#F6F0E8]'
                      : 'bg-white border-[#A87654]/30 text-[#2B211C]'
                  }`}
                >
                  {services
                    .filter((s) => s.active)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {lang === 'vi' ? s.nameVi : s.nameEn} — {s.price.toLocaleString('vi-VN')} VND
                      </option>
                    ))}
                </select>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className={mutedTextClass}>
                    {lang === 'vi' ? selectedService.descVi : selectedService.descEn}
                  </span>
                  <span className="font-extrabold text-base text-[#A87654] dark:text-[#E6B89C] tabular-nums">
                    {selectedService.price.toLocaleString('vi-VN')} VND
                  </span>
                </div>
              </div>

              {/* Customer Information */}
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold border-b border-[#A87654]/20 pb-2">
                  {lang === 'vi' ? '2. Thông Tin Khách Hàng' : '2. Customer Information'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      {lang === 'vi' ? 'Họ và tên *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      value={bookingForm.customerName}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, customerName: e.target.value })
                      }
                      placeholder="Nguyễn Minh Anh"
                      className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                        isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                      }`}
                    />
                    {formErrors.customerName && (
                      <p className="text-xs text-rose-500 mt-1">{formErrors.customerName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      {lang === 'vi' ? 'Ngày tháng năm sinh *' : 'Date of Birth *'}
                    </label>
                    <input
                      type="date"
                      value={bookingForm.dob}
                      onChange={(e) => setBookingForm({ ...bookingForm, dob: e.target.value })}
                      className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                        isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                      }`}
                    />
                    {formErrors.dob && <p className="text-xs text-rose-500 mt-1">{formErrors.dob}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      {lang === 'vi' ? 'Email nhận kết quả *' : 'Contact Email *'}
                    </label>
                    <input
                      type="email"
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                        isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                      }`}
                    />
                    {formErrors.email && (
                      <p className="text-xs text-rose-500 mt-1">{formErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      {lang === 'vi' ? 'Số điện thoại / Zalo *' : 'Phone / Zalo Number *'}
                    </label>
                    <input
                      type="tel"
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                      placeholder={HOTLINE}
                      className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                        isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="text-xs text-rose-500 mt-1">{formErrors.phone}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1.5">
                      {lang === 'vi' ? 'Kênh liên hệ ưu tiên' : 'Preferred Contact Method'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Zalo', 'Instagram', 'Messenger', 'Email'].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setBookingForm({ ...bookingForm, contactMethod: m })}
                          className={`px-4 py-2 rounded-full text-xs font-bold border cursor-pointer ${
                            bookingForm.contactMethod === m
                              ? 'bg-[#A87654] text-white border-[#A87654]'
                              : 'border-[#A87654]/25'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tarot Questions & Conditional Fields */}
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-bold border-b border-[#A87654]/20 pb-2">
                  {lang === 'vi' ? '3. Nội Dung Trải Bài & Câu Hỏi' : '3. Tarot Questions & Context'}
                </h3>

                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    {lang === 'vi' ? 'Lĩnh vực trải bài' : 'Tarot Reading Category'}
                  </label>
                  <select
                    value={bookingForm.category}
                    onChange={(e) => setBookingForm({ ...bookingForm, category: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                      isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                    }`}
                  >
                    <option value="Love & Relationship">
                      {lang === 'vi' ? 'Tình yêu & Mối quan hệ' : 'Love & Relationship'}
                    </option>
                    <option value="Education & Studying">
                      {lang === 'vi' ? 'Học tập & Thi cử' : 'Education & Studying'}
                    </option>
                    <option value="Friendship">
                      {lang === 'vi' ? 'Tình bạn & Kết nối' : 'Friendship'}
                    </option>
                    <option value="Career & Work">
                      {lang === 'vi' ? 'Công việc & Sự nghiệp' : 'Career & Work'}
                    </option>
                    <option value="General Guidance">
                      {lang === 'vi' ? 'Tổng quan cuộc sống' : 'General Guidance'}
                    </option>
                  </select>
                </div>

                {/* Person 2 Conditional Fields for Love/Relationship */}
                {isLoveCategory && (
                  <div
                    className={`p-5 rounded-2xl border space-y-4 ${
                      isDarkPage
                        ? 'bg-[#261D30]/70 border-[#D8A3A6]/30'
                        : 'bg-[#F5E9E2]/60 border-[#D8A3A6]/50'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#A87654] dark:text-[#F2C3C6]">
                      {lang === 'vi'
                        ? '♥ Thông Tin Đối Phương (Người Thứ 2)'
                        : '♥ Person 2 Information'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          {lang === 'vi' ? 'Họ tên / Biệt danh *' : 'Full Name *'}
                        </label>
                        <input
                          type="text"
                          value={bookingForm.person2Name}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, person2Name: e.target.value })
                          }
                          placeholder="Minh Quân"
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
                            isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                          }`}
                        />
                        {formErrors.person2Name && (
                          <p className="text-xs text-rose-500 mt-1">{formErrors.person2Name}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold mb-1">
                          {lang === 'vi' ? 'Ngày sinh (nếu biết)' : 'Date of Birth'}
                        </label>
                        <input
                          type="date"
                          value={bookingForm.person2Dob}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, person2Dob: e.target.value })
                          }
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
                            isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold mb-1">
                          {lang === 'vi' ? 'Trạng thái mối quan hệ' : 'Relationship Status'}
                        </label>
                        <select
                          value={bookingForm.person2Status}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, person2Status: e.target.value })
                          }
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none ${
                            isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                          }`}
                        >
                          <option value="Crush">Crush</option>
                          <option value="Ex-partner">Ex-partner / Người yêu cũ</option>
                          <option value="Current partner">Current partner / Đang yêu</option>
                          <option value="Talking stage">Talking stage / Đang tìm hiểu</option>
                          <option value="Spouse">Spouse / Vợ chồng</option>
                          <option value="Complicated relationship">
                            Complicated / Mập mờ
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Individual Question Inputs (Exact count enforced) */}
                {selectedService.group === 'individual' ? (
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-[#A87654]">
                      {lang === 'vi'
                        ? `Gói này bao gồm đúng ${selectedService.questionCount} câu hỏi:`
                        : `This package includes ${selectedService.questionCount} question(s):`}
                    </p>
                    {Array.from({ length: selectedService.questionCount || 1 }).map((_, idx) => (
                      <div key={idx}>
                        <label className="block text-xs font-bold mb-1">
                          {lang === 'vi' ? `Câu hỏi ${idx + 1} *` : `Question ${idx + 1} *`}
                        </label>
                        <input
                          type="text"
                          value={bookingForm.questions[idx] || ''}
                          onChange={(e) => {
                            const updated = [...bookingForm.questions];
                            updated[idx] = e.target.value;
                            setBookingForm({ ...bookingForm, questions: updated });
                          }}
                          placeholder={
                            lang === 'vi'
                              ? 'Nhập câu hỏi rõ ràng của bạn...'
                              : 'Enter your clear question...'
                          }
                          className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                            isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                          }`}
                        />
                      </div>
                    ))}
                    {formErrors.questions && (
                      <p className="text-xs text-rose-500">{formErrors.questions}</p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {selectedService.group === 'time' && (
                      <div>
                        <label className="block text-xs font-bold mb-1.5">
                          {lang === 'vi'
                            ? `Khung giờ hẹn mong muốn (Thời lượng: ${selectedService.durationMinutes} phút) *`
                            : `Preferred Appointment Time (${selectedService.durationMinutes} mins) *`}
                        </label>
                        <input
                          type="text"
                          value={bookingForm.preferredTime}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, preferredTime: e.target.value })
                          }
                          placeholder={
                            lang === 'vi'
                              ? 'Ví dụ: 20:30 tối nay hoặc 14:00 chiều mai'
                              : 'E.g., Tonight at 8:30 PM or Tomorrow 2:00 PM'
                          }
                          className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                            isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                          }`}
                        />
                        {formErrors.preferredTime && (
                          <p className="text-xs text-rose-500 mt-1">{formErrors.preferredTime}</p>
                        )}
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold mb-1.5">
                        {lang === 'vi'
                          ? 'Câu hỏi & bối cảnh câu chuyện của bạn *'
                          : 'Your Questions & Story Context *'}
                      </label>
                      <textarea
                        rows={4}
                        value={bookingForm.questions[0] || ''}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, questions: [e.target.value] })
                        }
                        placeholder={
                          lang === 'vi'
                            ? 'Chia sẻ ngắn gọn hoàn cảnh hiện tại và điều bạn muốn tìm câu trả lời...'
                            : 'Share a brief background of your situation and what clarity you seek...'
                        }
                        className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                          isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                        }`}
                      />
                      {formErrors.questions && (
                        <p className="text-xs text-rose-500 mt-1">{formErrors.questions}</p>
                      )}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    {lang === 'vi' ? 'Ghi chú thêm (tùy chọn)' : 'Additional Notes (optional)'}
                  </label>
                  <input
                    type="text"
                    value={bookingForm.additionalInfo}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, additionalInfo: e.target.value })
                    }
                    placeholder={
                      lang === 'vi'
                        ? 'Ví dụ: Mình muốn nhận lời giải qua Zalo...'
                        : 'E.g., Prefer receiving photos via Zalo...'
                    }
                    className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                      isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#A87654] hover:bg-[#8E6142] text-[#FBF8F4] font-bold text-base shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>
                  {lang === 'vi'
                    ? `Tiếp tục thanh toán VietQR (${selectedService.price.toLocaleString('vi-VN')} VND)`
                    : `Proceed to VietQR Payment (${selectedService.price.toLocaleString('vi-VN')} VND)`}
                </span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </form>
          </section>
        )}

        {/* ------------------------------------------------------------------
            6. VIETCOMBANK VIETQR PAYMENT & BILL UPLOAD PAGE
            ------------------------------------------------------------------ */}
        {activePage === 'payment' && activePaymentOrder && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#A87654]">
                VIETCOMBANK • VIETQR / NAPAS 247
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-bold mt-2">
                {lang === 'vi'
                  ? `Thanh Toán Đơn Hàng #${activePaymentOrder.id}`
                  : `Complete Payment for #${activePaymentOrder.id}`}
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: Official Vietcombank QR & Account Info */}
              <div className={`lg:col-span-6 rounded-3xl p-6 sm:p-8 border space-y-5 ${cardSurfaceClass}`}>
                <div className="bg-white rounded-2xl p-4 border border-[#A87654]/25 max-w-[270px] mx-auto text-center shadow-sm">
                  <img
                    src={qrImgSrc}
                    onError={() => setQrImgSrc(getVietQRUrl(activePaymentOrder))}
                    alt="Vietcombank VietQR Brianna Tarot"
                    className="w-full h-auto rounded-xl mx-auto"
                  />
                  <p className="text-[11px] font-bold text-[#2B211C] mt-2">
                    VIETCOMBANK • {BANK_INFO.accountNumber}
                  </p>
                </div>

                <div className="flex justify-center">
                  <a
                    href={qrImgSrc}
                    download={`VietQR_${activePaymentOrder.id}.jpg`}
                    className="px-4 py-2 rounded-full border border-[#A87654]/35 text-xs font-bold flex items-center gap-1.5 hover:bg-[#A87654]/10"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{lang === 'vi' ? 'Tải mã QR' : 'Download QR Code'}</span>
                  </a>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#A87654]/10">
                    <div>
                      <p className={`text-[11px] ${mutedTextClass}`}>Ngân hàng / Bank</p>
                      <p className="font-bold">
                        {BANK_INFO.bankName} (BIN: {BANK_INFO.bin})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#A87654]/10">
                    <div>
                      <p className={`text-[11px] ${mutedTextClass}`}>
                        {lang === 'vi' ? 'Số tài khoản' : 'Account Number'}
                      </p>
                      <p className="font-extrabold text-base tabular-nums">{BANK_INFO.accountNumber}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyText(BANK_INFO.accountNumber, 'STK')}
                      className="px-3 py-1.5 rounded-full bg-[#A87654] text-white text-xs font-bold cursor-pointer flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#A87654]/10">
                    <div>
                      <p className={`text-[11px] ${mutedTextClass}`}>
                        {lang === 'vi' ? 'Chủ tài khoản' : 'Account Holder'}
                      </p>
                      <p className="font-bold">{BANK_INFO.accountHolder}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyText(BANK_INFO.accountHolder, 'Chủ TK')}
                      className="px-3 py-1.5 rounded-full bg-[#A87654] text-white text-xs font-bold cursor-pointer flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#D8A3A6]/25 border border-[#D8A3A6]/40">
                    <div>
                      <p className={`text-[11px] ${mutedTextClass}`}>
                        {lang === 'vi' ? 'Số tiền chính xác' : 'Exact Amount'}
                      </p>
                      <p className="font-extrabold text-lg tabular-nums text-[#A87654] dark:text-[#F2C3C6]">
                        {activePaymentOrder.amount.toLocaleString('vi-VN')} VND
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#D8A3A6]/25 border border-[#D8A3A6]/40">
                    <div>
                      <p className={`text-[11px] ${mutedTextClass}`}>
                        {lang === 'vi' ? 'Nội dung chuyển khoản bắt buộc' : 'Required Transfer Note'}
                      </p>
                      <p className="font-extrabold text-base">{activePaymentOrder.transferDesc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyText(activePaymentOrder.transferDesc, 'Nội dung CK')}
                      className="px-3 py-1.5 rounded-full bg-[#2B211C] text-white text-xs font-bold cursor-pointer flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Bill Upload & Confirmation */}
              <div className={`lg:col-span-6 rounded-3xl p-6 sm:p-8 border space-y-6 ${cardSurfaceClass}`}>
                <h3 className="font-display text-2xl font-bold">
                  {lang === 'vi'
                    ? 'Tải Lên Ảnh Chụp Hóa Đơn (Bill)'
                    : 'Upload Payment Receipt'}
                </h3>
                <p className={`text-sm leading-relaxed ${mutedTextClass}`}>
                  {lang === 'vi'
                    ? 'Sau khi chuyển khoản đúng số tiền và nội dung BRIANNA [MÃ ĐƠN], vui lòng tải lên ảnh chụp màn hình giao dịch (JPG, PNG, PDF). Admin sẽ kiểm tra và xác nhận đơn cho bạn.'
                    : 'After transferring the exact amount with your order code, upload your receipt screenshot (JPG, PNG, PDF). Admin will verify and confirm your order.'}
                </p>

                <label className="block border-2 border-dashed border-[#A87654]/40 rounded-2xl p-6 text-center cursor-pointer hover:border-[#A87654] transition-colors">
                  <Upload className="w-8 h-8 mx-auto text-[#A87654] mb-2" />
                  <p className="font-bold text-sm">
                    {receiptFileName ||
                      (lang === 'vi'
                        ? 'Nhấn để chọn ảnh bill (JPG, JPEG, PNG, PDF)'
                        : 'Click to select receipt (JPG, JPEG, PNG, PDF)')}
                  </p>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf,image/*"
                    onChange={handleReceiptFileChange}
                    className="hidden"
                  />
                </label>

                {receiptPreview && (
                  <div className="rounded-2xl overflow-hidden border border-[#A87654]/25 max-h-60 flex items-center justify-center bg-black/5">
                    {receiptFileName.toLowerCase().endsWith('.pdf') ? (
                      <div className="p-6 text-center text-sm font-bold flex items-center gap-2">
                        <FileText className="w-5 h-5 text-[#A87654]" />
                        <span>{receiptFileName}</span>
                      </div>
                    ) : (
                      <img
                        src={receiptPreview}
                        alt="Receipt Preview"
                        className="max-h-60 w-auto object-contain"
                      />
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleUploadReceiptSubmit}
                  className="w-full py-3.5 rounded-full bg-[#A87654] hover:bg-[#8E6142] text-[#FBF8F4] font-bold text-sm shadow-md cursor-pointer transition-colors"
                >
                  {lang === 'vi'
                    ? 'Tôi đã thanh toán & Gửi hóa đơn'
                    : 'I Have Completed Payment & Upload Receipt'}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ------------------------------------------------------------------
            7. CUSTOMER ORDER TRACKING & OWNER ADMIN DASHBOARD
            ------------------------------------------------------------------ */}
        {activePage === 'dashboard' && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#A87654]">
                  {lang === 'vi' ? 'QUẢN LÝ ĐƠN HÀNG & LỊCH SỬ TRẢI BÀI' : 'ORDER TRACKING & ADMIN'}
                </span>
                <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1">
                  {dashboardMode === 'admin'
                    ? lang === 'vi'
                      ? 'Bảng Điều Khiển Quản Trị (Admin Brianna)'
                      : 'Brianna Tarot Admin Dashboard'
                    : lang === 'vi'
                    ? 'Tra Cứu Đơn Hàng & Kết Quả Trải Bài'
                    : 'Your Orders & Tarot Reading History'}
                </h1>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDashboardMode('customer')}
                  className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                    dashboardMode === 'customer'
                      ? 'bg-[#A87654] text-white'
                      : 'border border-[#A87654]/30'
                  }`}
                >
                  {lang === 'vi' ? 'Khách hàng' : 'Customer View'}
                </button>

                {isAdminUnlocked ? (
                  <button
                    type="button"
                    onClick={() => setDashboardMode('admin')}
                    className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer flex items-center gap-1.5 ${
                      dashboardMode === 'admin'
                        ? 'bg-[#D8A3A6] text-[#23191E]'
                        : 'border border-[#D8A3A6]/40'
                    }`}
                  >
                    <Unlock className="w-3.5 h-3.5" />
                    <span>Admin Panel</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setAdminModalOpen(true)}
                    className="px-4 py-2 rounded-full border border-[#A87654]/35 text-xs font-bold cursor-pointer flex items-center gap-1.5 hover:bg-[#A87654]/10"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{lang === 'vi' ? 'Đăng nhập Admin' : 'Admin Login'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
                <input
                  type="text"
                  value={orderSearchQuery}
                  onChange={(e) => setOrderSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'vi'
                      ? 'Tìm mã đơn (BT2026...), tên hoặc SĐT...'
                      : 'Search order ID, name, or phone...'
                  }
                  className={`w-full pl-10 pr-4 py-2.5 rounded-full border text-xs outline-none ${
                    isDarkPage ? 'bg-[#1E1924] border-[#D8A3A6]/25' : 'bg-[#FBF8F4] border-[#A87654]/25'
                  }`}
                />
              </div>

              {dashboardMode === 'admin' && (
                <div className="flex flex-wrap gap-1.5">
                  {['ALL', 'PENDING_PAYMENT', 'PAYMENT_UNDER_REVIEW', 'PAID', 'COMPLETED'].map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setAdminStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold cursor-pointer ${
                          adminStatusFilter === st
                            ? 'bg-[#A87654] text-white'
                            : 'border border-[#A87654]/25'
                        }`}
                      >
                        {st === 'ALL'
                          ? lang === 'vi'
                            ? 'Tất cả'
                            : 'All'
                          : ORDER_STATUS_META[st]?.[lang] || st}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Admin Revenue & Stats Strip */}
            {dashboardMode === 'admin' && isAdminUnlocked && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className={`rounded-2xl p-5 border ${cardSurfaceClass}`}>
                  <p className={`text-xs ${mutedTextClass}`}>
                    {lang === 'vi' ? 'Tổng đơn hàng' : 'Total Orders'}
                  </p>
                  <p className="font-display text-3xl font-bold mt-1 tabular-nums">{orders.length}</p>
                </div>
                <div className={`rounded-2xl p-5 border ${cardSurfaceClass}`}>
                  <p className={`text-xs ${mutedTextClass}`}>
                    {lang === 'vi' ? 'Chờ duyệt bill' : 'Receipts Under Review'}
                  </p>
                  <p className="font-display text-3xl font-bold mt-1 text-sky-500 tabular-nums">
                    {orders.filter((o) => o.status === 'PAYMENT_UNDER_REVIEW').length}
                  </p>
                </div>
                <div className={`rounded-2xl p-5 border ${cardSurfaceClass}`}>
                  <p className={`text-xs ${mutedTextClass}`}>
                    {lang === 'vi' ? 'Đã hoàn thành' : 'Completed Readings'}
                  </p>
                  <p className="font-display text-3xl font-bold mt-1 text-emerald-500 tabular-nums">
                    {orders.filter((o) => o.status === 'COMPLETED').length}
                  </p>
                </div>
                <div className={`rounded-2xl p-5 border ${cardSurfaceClass}`}>
                  <p className={`text-xs ${mutedTextClass}`}>
                    {lang === 'vi' ? 'Doanh thu đã xác nhận' : 'Verified Revenue'}
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold mt-1 text-[#A87654] tabular-nums">
                    {orders
                      .filter((o) => ['PAID', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED'].includes(o.status))
                      .reduce((sum, o) => sum + o.amount, 0)
                      .toLocaleString('vi-VN')}{' '}
                    đ
                  </p>
                </div>
              </div>
            )}

            {/* Orders List */}
            <div className="space-y-5">
              {orders
                .filter((o) => {
                  const q = orderSearchQuery.trim().toLowerCase();
                  const matchesQ =
                    !q ||
                    o.id.toLowerCase().includes(q) ||
                    o.customerName.toLowerCase().includes(q) ||
                    o.phone.includes(q);
                  const matchesSt =
                    dashboardMode !== 'admin' ||
                    adminStatusFilter === 'ALL' ||
                    o.status === adminStatusFilter;
                  return matchesQ && matchesSt;
                })
                .map((order) => {
                  const stMeta = ORDER_STATUS_META[order.status] || ORDER_STATUS_META.PENDING_PAYMENT;
                  return (
                    <div
                      key={order.id}
                      className={`rounded-3xl p-6 border space-y-4 ${cardSurfaceClass}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A87654]/15 pb-3">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="font-extrabold text-base text-[#A87654] dark:text-[#E6B89C]">
                              #{order.id}
                            </span>
                            <span
                              className={`px-3 py-0.5 rounded-full text-[11px] font-bold border ${stMeta.color}`}
                            >
                              {lang === 'vi' ? stMeta.vi : stMeta.en}
                            </span>
                          </div>
                          <p className={`text-xs mt-1 ${mutedTextClass}`}>
                            {order.customerName} • {order.phone} • {order.createdAt}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="font-bold text-sm">
                            {lang === 'vi' ? order.serviceNameVi : order.serviceNameEn}
                          </p>
                          <p className="font-extrabold text-base tabular-nums text-[#A87654] dark:text-[#E6B89C]">
                            {order.amount.toLocaleString('vi-VN')} VND
                          </p>
                        </div>
                      </div>

                      {/* Questions Submitted */}
                      <div className="text-xs sm:text-sm space-y-1">
                        <p className="font-bold text-[#A87654]">
                          {lang === 'vi' ? 'Câu hỏi đã gửi:' : 'Submitted Questions:'}
                        </p>
                        {order.questions.map((q, i) => (
                          <p key={i}>• {q}</p>
                        ))}
                        {order.person2 && (
                          <p className={`text-xs mt-1 ${mutedTextClass}`}>
                            ♥ {lang === 'vi' ? 'Đối phương:' : 'Person 2:'} {order.person2.name} (
                            {order.person2.status})
                          </p>
                        )}
                      </div>

                      {/* Delivered Reading Result (if completed) */}
                      {order.readingResult && (
                        <div
                          className={`p-5 rounded-2xl border space-y-4 ${
                            isDarkPage
                              ? 'bg-[#141118] border-[#D8A3A6]/30'
                              : 'bg-[#F6F0E8] border-[#A87654]/25'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#A87654]">
                              ✦ {lang === 'vi' ? 'Kết Quả Trải Bài Từ Brianna Tarot' : 'Delivered Reading'}
                            </span>
                            <span className={`text-[11px] ${mutedTextClass}`}>
                              {order.readingResult.deliveredAt}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            {order.readingResult.cards.map((rc, idx) => {
                              const cardObj = FULL_TAROT_DECK[rc.cardId] || FULL_TAROT_DECK[0];
                              return (
                                <div key={idx} className="w-24 aspect-[2/3.3]">
                                  <TarotCardFaceSVG
                                    card={cardObj}
                                    isReversed={rc.isReversed}
                                    lang={lang}
                                  />
                                </div>
                              );
                            })}
                          </div>

                          <p className="text-sm leading-relaxed">
                            {lang === 'vi'
                              ? order.readingResult.interpretationVi
                              : order.readingResult.interpretationEn}
                          </p>
                        </div>
                      )}

                      {/* Action Buttons (Customer & Admin) */}
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        {order.status === 'PENDING_PAYMENT' && (
                          <button
                            type="button"
                            onClick={() => {
                              setActivePaymentOrderId(order.id);
                              navigateToPage('payment');
                            }}
                            className="px-4 py-2 rounded-full bg-[#A87654] text-white text-xs font-bold cursor-pointer"
                          >
                            {lang === 'vi' ? 'Thanh toán & Up Bill' : 'Pay & Upload Receipt'}
                          </button>
                        )}

                        {order.receiptPreview && (
                          <button
                            type="button"
                            onClick={() => setReceiptModalOrder(order)}
                            className="px-4 py-2 rounded-full border border-[#A87654]/35 text-xs font-bold cursor-pointer flex items-center gap-1.5"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{lang === 'vi' ? 'Xem Bill CK' : 'View Receipt'}</span>
                          </button>
                        )}

                        {dashboardMode === 'admin' && isAdminUnlocked && (
                          <>
                            {order.status !== 'PAID' && order.status !== 'COMPLETED' && (
                              <button
                                type="button"
                                onClick={() => handleAdminUpdateOrderStatus(order.id, 'PAID')}
                                className="px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                              >
                                {lang === 'vi' ? '✓ Xác nhận đã nhận tiền (PAID)' : '✓ Confirm Payment'}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setDeliverModalOrder(order);
                                setDeliverTextVi(order.readingResult?.interpretationVi || '');
                                setDeliverTextEn(order.readingResult?.interpretationEn || '');
                              }}
                              className="px-4 py-2 rounded-full bg-[#D8A3A6] text-[#23191E] text-xs font-bold cursor-pointer"
                            >
                              {lang === 'vi' ? '✦ Trả bài cho khách' : '✦ Deliver Reading'}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        )}
      </main>

      {/* ====================================================================
          FOOTER
          ==================================================================== */}
      <footer
        className={`mt-16 border-t transition-colors ${
          isDarkPage
            ? 'bg-[#110E14] border-[#D8A3A6]/15 text-[#F6F0E8]'
            : 'bg-[#EFE6DC] border-[#A87654]/20 text-[#2B211C]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <BriannaButterflyAvatar size={64} showScript={true} darkBg={isDarkPage} />
              <p className={`text-xs leading-relaxed ${mutedTextClass}`}>
                {lang === 'vi'
                  ? 'Không gian Tarot chữa lành, ấm áp và riêng tư. Lắng nghe trực giác để tìm thấy câu trả lời dành cho bạn.'
                  : 'Warm, intuitive, and private Tarot guidance. Listen to your intuition and discover your answers.'}
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#A87654]">
                {lang === 'vi' ? 'Khám Phá' : 'Explore'}
              </h4>
              <button
                type="button"
                onClick={() => navigateToPage('home')}
                className="block hover:underline cursor-pointer"
              >
                {lang === 'vi' ? 'Trang chủ' : 'Home'}
              </button>
              <button
                type="button"
                onClick={() => navigateToPage('pricing')}
                className="block hover:underline cursor-pointer"
              >
                {lang === 'vi' ? 'Bảng giá dịch vụ' : 'Price List'}
              </button>
              <button
                type="button"
                onClick={() => navigateToPage('reading')}
                className="block hover:underline cursor-pointer"
              >
                {lang === 'vi' ? 'Trải bài tự động' : 'Automated Reading'}
              </button>
              <button
                type="button"
                onClick={() => navigateToPage('library')}
                className="block hover:underline cursor-pointer"
              >
                {lang === 'vi' ? 'Thư viện 78 lá bài' : '78-Card Library'}
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#A87654]">
                {lang === 'vi' ? 'Chính Sách & Quyền Quản Trị' : 'Policies & Owner Access'}
              </h4>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="block hover:underline cursor-pointer"
              >
                {lang === 'vi' ? 'Chính sách bảo mật' : 'Privacy Policy'}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="block hover:underline cursor-pointer"
              >
                {lang === 'vi' ? 'Điều khoản dịch vụ' : 'Terms of Service'}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('refund')}
                className="block hover:underline cursor-pointer"
              >
                {lang === 'vi' ? 'Chính sách hoàn tiền' : 'Refund Policy'}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('payment')}
                className="block hover:underline cursor-pointer"
              >
                {lang === 'vi' ? 'Thông tin thanh toán VietQR' : 'Payment Information'}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('domain')}
                className="block text-[#A87654] font-semibold hover:underline cursor-pointer"
              >
                {lang === 'vi' ? 'Tên miền & Link Bio (briannatarot.vn)' : 'Domain & Bio Links'}
              </button>
              <button
                type="button"
                onClick={() => setAdminModalOpen(true)}
                className="block text-[#D8A3A6] font-semibold hover:underline cursor-pointer"
              >
                {lang === 'vi' ? 'Quyền truy cập Admin' : 'Admin Owner Access'}
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#A87654]">
                {lang === 'vi' ? 'Liên Hệ & Đặt Lịch' : 'Contact'}
              </h4>
              <p>
                Hotline / Zalo:{' '}
                <a href={`tel:${HOTLINE}`} className="font-bold hover:underline tabular-nums">
                  {HOTLINE_DISPLAY}
                </a>
              </p>
              <p>
                Bank: <strong>VIETCOMBANK</strong> – <span className="tabular-nums">1041587067</span>
              </p>
              <p className="text-xs">NGUYEN HUYNH MINH ANH</p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#A87654]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <p>© 2026 TAROT BRIANNA. All Rights Reserved.</p>
            <p className={`font-semibold ${toneMode === 'dark' ? 'text-[#E6B89C]' : 'text-[#A87654]'}`}>
              {lang === 'vi'
                ? 'Bộ bài Rider–Waite–Smith (1909) • Song ngữ Việt – Anh • VietQR 24/7'
                : 'Rider–Waite–Smith (1909) Deck • Bilingual VI – EN • VietQR 24/7'}
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Quick-Action Dock */}
      <div
        className={`fixed bottom-3 left-1/2 -translate-x-1/2 z-30 md:hidden flex items-center gap-1.5 px-2.5 py-2 rounded-full border backdrop-blur-xl shadow-xl ${
          toneMode === 'dark'
            ? 'bg-[#1E1924]/92 border-[#D8A3A6]/35 text-[#F6F0E8]'
            : 'bg-[#FBF8F4]/92 border-[#A87654]/35 text-[#2B211C]'
        }`}
      >
        {[
          { id: 'home', label: lang === 'vi' ? 'Trang chủ' : 'Home' },
          { id: 'reading', label: lang === 'vi' ? 'Trải bài' : 'Read' },
          { id: 'library', label: lang === 'vi' ? '78 Lá' : 'Deck' },
          { id: 'book', label: lang === 'vi' ? 'Đặt lịch' : 'Book', primary: true },
          { id: 'dashboard', label: lang === 'vi' ? 'Đơn' : 'Orders' }
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => navigateToPage(item.id)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
              item.primary
                ? 'bg-[#A87654] text-[#FBF8F4]'
                : activePage === item.id
                ? 'bg-[#D8A3A6] text-[#23191E]'
                : 'opacity-80 hover:opacity-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* ====================================================================
          MODALS (CARD DETAIL, ADMIN LOGIN, RECEIPT VIEWER, DELIVER READING, LEGAL)
          ==================================================================== */}
      {/* 1. Card Meaning Modal */}
      {selectedCardModal && (
        <div
          onClick={() => setSelectedCardModal(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-2xl w-full rounded-3xl p-6 sm:p-8 border max-h-[90vh] overflow-y-auto space-y-5 ${cardSurfaceClass}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#A87654]">
                  {selectedCardModal.arcana} Arcana • {selectedCardModal.num}
                </span>
                <h3 className="font-display text-3xl font-bold mt-1">
                  {lang === 'vi' ? selectedCardModal.vi : selectedCardModal.en}
                </h3>
                <p className={`text-xs ${mutedTextClass}`}>{selectedCardModal.en}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCardModal(null)}
                className="p-2 rounded-full border border-[#A87654]/25 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-4 w-40 mx-auto aspect-[2/3.3]">
                <TarotCardFaceSVG card={selectedCardModal} lang={lang} />
              </div>

              <div className="sm:col-span-8 space-y-3 text-xs sm:text-sm">
                <div>
                  <p className="font-bold text-emerald-600 dark:text-emerald-400">
                    {lang === 'vi' ? '✦ Ý nghĩa lá xuôi:' : '✦ Upright Meaning:'}
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    {lang === 'vi' ? selectedCardModal.upVi : selectedCardModal.upEn}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-rose-600 dark:text-rose-400">
                    {lang === 'vi' ? '✦ Ý nghĩa lá ngược:' : '✦ Reversed Meaning:'}
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    {lang === 'vi' ? selectedCardModal.revVi : selectedCardModal.revEn}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[#A87654]">
                    {lang === 'vi' ? '♥ Tình cảm:' : '♥ Love:'}
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    {lang === 'vi' ? selectedCardModal.loveVi : selectedCardModal.loveEn}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[#A87654]">
                    {lang === 'vi' ? '★ Công việc & Học tập:' : '★ Career & Study:'}
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    {lang === 'vi' ? selectedCardModal.careerVi : selectedCardModal.careerEn}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Admin Passcode Modal */}
      {adminModalOpen && (
        <div
          onClick={() => setAdminModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAdminUnlock}
            className={`max-w-md w-full rounded-3xl p-6 sm:p-8 border space-y-5 ${cardSurfaceClass}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold">
                {lang === 'vi' ? 'Quyền Truy Cập Admin' : 'Admin Owner Login'}
              </h3>
              <button
                type="button"
                onClick={() => setAdminModalOpen(false)}
                className="p-2 rounded-full border border-[#A87654]/25 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className={`text-xs leading-relaxed ${mutedTextClass}`}>
              {lang === 'vi'
                ? 'Nhập mã quản trị BRIANNA2026 hoặc số Hotline 0375828109 để mở trang duyệt bill & trả bài.'
                : 'Enter owner passcode BRIANNA2026 or hotline 0375828109 to manage orders & receipts.'}
            </p>
            <input
              type="password"
              value={adminPassInput}
              onChange={(e) => {
                setAdminPassInput(e.target.value);
                setAdminPassError(false);
              }}
              placeholder="BRIANNA2026"
              className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none ${
                isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/30' : 'bg-white border-[#A87654]/30'
              }`}
            />
            {adminPassError && (
              <p className="text-xs text-rose-500 font-semibold">
                {lang === 'vi'
                  ? 'Mã truy cập chưa đúng. Thử lại với BRIANNA2026 hoặc 0375828109.'
                  : 'Invalid passcode. Try BRIANNA2026 or 0375828109.'}
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#A87654] text-white font-bold text-sm cursor-pointer"
            >
              {lang === 'vi' ? 'Mở Bảng Điều Khiển Admin' : 'Unlock Admin Panel'}
            </button>
          </form>
        </div>
      )}

      {/* 3. Receipt Inspector Modal */}
      {receiptModalOrder && (
        <div
          onClick={() => setReceiptModalOrder(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-lg w-full rounded-3xl p-6 border space-y-4 ${cardSurfaceClass}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold">
                Bill CK #{receiptModalOrder.id}
              </h3>
              <button
                type="button"
                onClick={() => setReceiptModalOrder(null)}
                className="p-2 rounded-full border border-[#A87654]/25 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs">
              File: <strong>{receiptModalOrder.receiptFileName}</strong> •{' '}
              {receiptModalOrder.amount.toLocaleString('vi-VN')} VND
            </p>
            {receiptModalOrder.receiptPreview?.startsWith('data:image') ? (
              <img
                src={receiptModalOrder.receiptPreview}
                alt="Payment Receipt"
                className="max-h-80 mx-auto rounded-2xl border"
              />
            ) : (
              <div className="p-8 rounded-2xl border text-center text-sm">
                <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-500 mb-2" />
                <p>{receiptModalOrder.receiptFileName}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. Admin Deliver Reading Modal */}
      {deliverModalOrder && (
        <div
          onClick={() => setDeliverModalOrder(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAdminDeliverReading}
            className={`max-w-xl w-full rounded-3xl p-6 sm:p-8 border space-y-4 max-h-[90vh] overflow-y-auto ${cardSurfaceClass}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold">
                {lang === 'vi'
                  ? `Trả Kết Quả Trải Bài #${deliverModalOrder.id}`
                  : `Deliver Reading #${deliverModalOrder.id}`}
              </h3>
              <button
                type="button"
                onClick={() => setDeliverModalOrder(null)}
                className="p-2 rounded-full border border-[#A87654]/25 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {deliverCardIds.map((cid, idx) => (
                <select
                  key={idx}
                  value={cid}
                  onChange={(e) => {
                    const updated = [...deliverCardIds];
                    updated[idx] = Number(e.target.value);
                    setDeliverCardIds(updated);
                  }}
                  className={`px-2.5 py-2 rounded-xl border text-xs ${
                    isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                  }`}
                >
                  {FULL_TAROT_DECK.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.vi} ({c.en})
                    </option>
                  ))}
                </select>
              ))}
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                {lang === 'vi' ? 'Lời luận giải Tiếng Việt' : 'Vietnamese Reading'}
              </label>
              <textarea
                rows={4}
                value={deliverTextVi}
                onChange={(e) => setDeliverTextVi(e.target.value)}
                placeholder="Nhập lời luận giải chi tiết gửi khách..."
                className={`w-full px-3.5 py-2.5 rounded-2xl border text-sm ${
                  isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                {lang === 'vi' ? 'Lời luận giải Tiếng Anh (tùy chọn)' : 'English Reading (optional)'}
              </label>
              <textarea
                rows={3}
                value={deliverTextEn}
                onChange={(e) => setDeliverTextEn(e.target.value)}
                placeholder="Optional English translation..."
                className={`w-full px-3.5 py-2.5 rounded-2xl border text-sm ${
                  isDarkPage ? 'bg-[#141118] border-[#D8A3A6]/25' : 'bg-white border-[#A87654]/25'
                }`}
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#A87654] text-white font-bold text-sm cursor-pointer"
            >
              {lang === 'vi' ? 'Gửi kết quả & Hoàn thành đơn' : 'Send Reading & Complete Order'}
            </button>
          </form>
        </div>
      )}

      {/* 5. Legal & Domain Info Modal */}
      {legalModal && (
        <div
          onClick={() => setLegalModal(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-lg w-full rounded-3xl p-6 sm:p-8 border space-y-4 ${cardSurfaceClass}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold">
                {legalModal === 'privacy'
                  ? 'Chính Sách Bảo Mật'
                  : legalModal === 'terms'
                  ? 'Điều Khoản Dịch Vụ'
                  : legalModal === 'refund'
                  ? 'Chính Sách Hoàn Tiền'
                  : legalModal === 'payment'
                  ? 'Thông Tin Thanh Toán VietQR'
                  : 'Tên Miền & Link Bio (briannatarot.vn)'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-2 rounded-full border border-[#A87654]/25 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-sm leading-relaxed space-y-2">
              {legalModal === 'domain' ? (
                <>
                  <p>
                    Tên miền chính thức gợi ý: <strong>briannatarot.vn</strong> /{' '}
                    <strong>briannatarot.com</strong>.
                  </p>
                  <p>Các đường dẫn nhanh gắn Bio TikTok / Instagram / Zalo:</p>
                  <ul className="list-disc pl-5 text-xs space-y-1">
                    <li>
                      <strong>#xem-tarot</strong> — Trải bài tự động miễn phí
                    </li>
                    <li>
                      <strong>#dat-lich</strong> — Đặt lịch xem Tarot 1:1
                    </li>
                    <li>
                      <strong>#bang-gia</strong> — Bảng giá chi tiết
                    </li>
                    <li>
                      <strong>#admin</strong> — Đăng nhập quản trị viên
                    </li>
                  </ul>
                </>
              ) : legalModal === 'payment' ? (
                <p>
                  Ngân hàng <strong>VIETCOMBANK</strong> • STK: <strong>1041587067</strong> • Chủ tài
                  khoản: <strong>NGUYEN HUYNH MINH ANH</strong>. Hỗ trợ chuyển khoản nhanh NAPAS 247 /
                  VietQR.
                </p>
              ) : (
                <p>
                  Mọi thông tin cá nhân, câu hỏi và nội dung trải bài của khách hàng tại TAROT BRIANNA
                  được bảo mật tuyệt đối 1:1. Hỗ trợ đổi lịch trước giờ hẹn ít nhất 2 giờ hoặc hoàn
                  tiền 100% nếu Reader không thể thực hiện phiên trải bài như cam kết.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}