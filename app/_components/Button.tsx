import { ReactNode, MouseEvent } from 'react';

interface ButtonProps {
  type: string;
  handler: (event: MouseEvent<HTMLButtonElement>) => void;
  caption?: string;     // Необязательное поле текста кнопки
  id?: string;          // Необязательный ID элемента
  children?: ReactNode; // Необязательные вложенные JSX-элементы
}

export default function Button({ caption, type, id, handler, children }: ButtonProps) {
  return (
    <button className={type} id={id} onClick={handler}>
      {caption}
      {children}
    </button>
  );
}