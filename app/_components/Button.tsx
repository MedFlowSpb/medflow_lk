import { ReactNode, MouseEvent } from 'react';

interface ButtonProps {
  type: string;
  handler: (event: MouseEvent<HTMLButtonElement>) => void;
  caption?: string;
  id?: string;
  children?: ReactNode;
}

export default function Button({ caption, type, id, handler, children }: ButtonProps) {
  return (
    <button className={type} id={id} onClick={handler}>
      {caption}
      {children}
    </button>
  );
}