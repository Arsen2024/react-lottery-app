import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"

type ModalProps = {
    title: string;
    show: boolean;
    onClose: () => void;
    children: React.ReactNode;
};

export default function Modal({title, show, onClose, children}: ModalProps) {
    if(!show) return null;

    return (
        <>
            <div
                className="modal-backdrop fade show"
                onClick={onClose}
            ></div>

            {/* Модалка */}
            <div className="modal d-block" tabIndex={-1}>
                <div
                    className="modal-dialog"
                    onClick={(e) => e.stopPropagation()} // блокуємо клік всередині модалки
                >
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">{title}</h5>
                            <button
                                type="button"
                                className="btn-close"
                                onClick={onClose}
                            ></button>
                        </div>
                        <div className="modal-body">{children}</div>
                    </div>
                </div>
            </div>
        </>
    );
}