export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'architecture' | 'database' | 'security' | 'management' | 'testing' | 'performance';
  readTime: string;
  date: string;
  author: string;
  impactScore: number;
  image: string;
}

export const categoryLabels: Record<string, string> = {
  all: 'همه',
  architecture: 'معماری نرم‌افزار',
  database: 'پایگاه داده',
  security: 'امنیت سایبری',
  management: 'مدیریت پروژه',
  testing: 'تست و کیفیت',
  performance: 'کارایی سیستم',
};

export const articlesData: Article[] = [
  {
    id: '1',
    title: 'اصول معماری میکروسرویس‌ها در مقیاس بالا',
    summary: 'راهنمای جامع طراحی سیستم‌های توزیع‌شده با قابلیت تحمل خطا و مقیاس‌پذیری افقی بالا.',
    content: 'در این مقاله به بررسی الگوهای CQRS، Event Sourcing و مکانیزم‌های کشینگ توزیع‌شده در معماری‌های کلان می‌پردازیم. مقیاس‌پذیری نیازمند درک عمیق از مرزهای سرویس‌ها و پروتکل‌های ارتباطی است.',
    category: 'architecture',
    readTime: '۸ دقیقه',
    date: '۱۴۰۳/۱۱/۱۰',
    author: 'تیم معماری سرخ',
    impactScore: 94,
    image: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg'
  },
  {
    id: '2',
    title: 'بهینه‌سازی و ایندکس‌گذاری پیشرفته در PostgreSQL',
    summary: 'چگونه با تحلیل کوئری‌ها و ساخت ایندکس‌های ترکیبی سرعت پاسخگویی دیتابیس را تا ۱۰ برابر افزایش دهیم.',
    content: 'ایندکس‌ها شمشیر دو لبه هستند. در اینجا با B-Tree، GIN، و Partial Indexes آشنا می‌شویم و یاد می‌گیریم چطور از Sequential Scans پرهزینه جلوگیری کنیم.',
    category: 'database',
    readTime: '۶ دقیقه',
    date: '۱۴۰۳/۱۱/۰۵',
    author: 'متخصص پایگاه داده',
    impactScore: 89,
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg'
  },
  {
    id: '3',
    title: 'راهکارهای نوین امنیت سایبری و مقابله با حملات DDoS',
    summary: 'حفاظت از زیرساخت ابری و وب‌اپلیکیشن‌ها در برابر تهدیدات مدرن امنیتی و تزریق کدهای مخرب.',
    content: 'امنیت یک لایه نیست بلکه یک فرآیند مستمر است. از تنظیم Web Application Firewall (WAF) تا مدیریت نشست‌ها و توکن‌های JWT امن.',
    category: 'security',
    readTime: '۱۰ دقیقه',
    date: '۱۴۰۳/۱۰/۲۸',
    author: 'واحد امنیت سرخ',
    impactScore: 97,
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg'
  },
  {
    id: '4',
    title: 'متدولوژی‌های چابک و مدیریت تیم‌های مهندسی',
    summary: 'بهبود بهره‌وری تیم‌های نرم‌افزاری با اسکرام، کانبان و معیارهای سنجش عملکرد کدهای تولیدی.',
    content: 'مدیریت تیم‌های فنی نیازمند تعادل میان استقلال مهندسان و اهداف تجاری شرکت است. ردیابی سرعت اسپرینت و کاهش جلسات غیرضروری.',
    category: 'management',
    readTime: '۵ دقیقه',
    date: '۱۴۰۳/۱۰/۲۰',
    author: 'مدیر پروژه ارشد',
    impactScore: 85,
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg'
  },
  {
    id: '5',
    title: 'تست خودکار و اتوماسیون CI/CD در پروژه‌های تجاری',
    summary: 'پیاده‌سازی پایپ‌لاین‌های استقرار پیوسته، تست‌های واحد (Unit) و تست‌های ایزوله End-to-End.',
    content: 'بدون تست خودکار، انتشار نسخه جدید همواره با استرس همراه است. استفاده از ابزارهای مدرن برای اجرای تست‌ها در هر کامیت.',
    category: 'testing',
    readTime: '۷ دقیقه',
    date: '۱۴۰۳/۱۰/۱۵',
    author: 'مهندس کیفیت',
    impactScore: 91,
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg'
  },
  {
    id: '6',
    title: 'بهینه‌سازی کارایی و مدیریت حافظه در برنامه‌های وب',
    summary: 'شناسایی و رفع گلوگاه‌های پردازشی، مدیریت بار شبکه و بهینه‌سازی بارگذاری اولیه.',
    content: 'سرعت بارگذاری و پاسخگویی رابط کاربری تأثیر مستقیم بر تجربه کاربری و رتبه سئو دارد. تحلیل Memory Leaks و بهینه‌سازی رندرینگ.',
    category: 'performance',
    readTime: '۹ دقیقه',
    date: '۱۴۰۳/۱۰/۱۰',
    author: 'تیم زیرساخت',
    impactScore: 93,
    image: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg'
  }
];
