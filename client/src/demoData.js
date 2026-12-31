const base = import.meta.env.BASE_URL || "/";

export const demoUsers = [
  {
    _id: "u1",
    name: "נועה כהן",
    username: "noa_c",
    email: "noa.cohen@example.com",
    address: "רחוב הרצל 12, ירושלים",
    phone: "050-1234567",
  },
  {
    _id: "u2",
    name: "תמר לוי",
    username: "tamar_l",
    email: "tamar.levi@example.com",
    address: "רחוב רבי עקיבא 45, בני ברק",
    phone: "052-7654321",
  },
  {
    _id: "u3",
    name: "יעל פרידמן",
    username: "yael_f",
    email: "yael.friedman@example.com",
    address: "שדרות יחזקאל 8, מודיעין עילית",
    phone: "054-9876543",
  },
];

export const demoTodos = [
  {
    _id: "t1",
    title: "להגיש את פרויקט ה-REST API",
    tags: ["לימודים", "דחוף"],
    completed: true,
  },
  {
    _id: "t2",
    title: "לסדר את ה-README ב-GitHub",
    tags: ["GitHub", "תיעוד"],
    completed: true,
  },
  {
    _id: "t3",
    title: "לבדוק את כל כפתורי העריכה והמחיקה במצב דמו",
    tags: ["בדיקות", "UI"],
    completed: false,
  },
  {
    _id: "t4",
    title: "להוסיף סינון לפי סטטוס משימה",
    tags: ["פיצ'ר", "React"],
    completed: false,
  },
];

export const demoPosts = [
  {
    _id: "p1",
    title: "איך העלינו את צד הלקוח ל-GitHub Pages",
    body: "הגדרנו base בקובץ vite.config.js, הוספנו basename ל-BrowserRouter ובנינו workflow אוטומטי ב-GitHub Actions.",
  },
  {
    _id: "p2",
    title: "עבודה מסודרת עם REST API",
    body: "חלוקה ברורה ל-Routes, Controllers ו-Models ב-Express הופכת את התחזוקה של צד השרת לפשוטה ונקייה הרבה יותר.",
  },
  {
    _id: "p3",
    title: "טיפים לעיצוב נקי עם Material UI",
    body: "שילוב נכון של רכיבי MUI עם מעט CSS מותאם אישית נותן תוצאה מודרנית ונקייה בלי להעמיס על המסך.",
  },
];

export const demoPhotos = [
  {
    _id: "ph1",
    title: "מחשב נייד בתאורה כהה",
    imageUrl: `${base}1.jpg`,
  },
  {
    _id: "ph2",
    title: "עמדת עבודה עם קפה ומחברת",
    imageUrl: `${base}2.jpg`,
  },
  {
    _id: "ph3",
    title: "סביבת פיתוח כפולת מסכים",
    imageUrl: `${base}3.jpg`,
  },
  {
    _id: "ph4",
    title: "קוד, משקפיים ומחברת",
    imageUrl: `${base}4.jpg`,
  },
];
