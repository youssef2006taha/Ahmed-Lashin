import { useSelector } from 'react-redux';
import { ar } from '../data/langs/ar';
import { en } from '../data/langs/en';

export function useCopy() {
  const language = useSelector((state) => state.lang.current);
  return language === 'ar' ? ar : en;
}
