import { Languages } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleLanguage } from '../../features/lang/langSlice';

export default function LanguageSwitcher({ data }) {
  const dispatch = useDispatch();
  const language = useSelector((state) => state.lang.currentLang);

  return (
    <button
      className="inline-flex items-center justify-center gap-2 border border-transparent bg-black px-3 text-xs text-white transition-colors hover:border-primary hover:text-primary cursor-pointer"
      type="button"
      onClick={() => dispatch(toggleLanguage())}
      aria-label={language === 'ar' ? data.switchToEnglish : data.switchToArabic}
    >
      <Languages size={17} />
      <span>{data.languageLabel}</span>
    </button>
  );
}
