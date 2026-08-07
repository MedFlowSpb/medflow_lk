'use client';

import { useEffect } from 'react';
import styles from '../_styles/ConfirmationModal.module.css';
import Button from './Button';

interface ConfirmationModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmCaption?: string;
    cancelCaption?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ConfirmationModal({
    isOpen,
    title,
    message,
    confirmCaption = "Удалить",
    cancelCaption = "Отмена",
    onConfirm,
    onCancel
}: ConfirmationModalProps) {

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <>
            <div className={styles.overlay} onClick={onCancel} />
            <div className={styles.modal}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.message}>{message}</p>
                <div className={styles.actions}>
                    <Button type={styles.cancelBtn} handler={onCancel}>
                        {cancelCaption}
                    </Button>
                    <Button type={styles.confirmBtn} handler={onConfirm}>
                        {confirmCaption}
                    </Button>
                </div>
            </div>
        </>
    );
}