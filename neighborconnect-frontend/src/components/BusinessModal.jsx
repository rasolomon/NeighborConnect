
import { useRef, useState } from "react";
import Business from "./Business";

export default function BusinessModal({ business, onClose }) {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);

    const dialogRef = useRef(null);
    const dragRef = useRef(null);

    if (!business) {
        return null;
    }

    const handlePointerDown = (event) => {
        // Only respond to the primary mouse button.
        if (event.button !== 0) return;

        // Don't start dragging when clicking the X button.
        if (event.target.closest("button")) return;

        const rect = dialogRef.current.getBoundingClientRect();

        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            initialX: position.x,
            initialY: position.y,
            baseLeft: rect.left - position.x,
            baseRight: rect.right - position.x,
            baseTop: rect.top - position.y,
            baseBottom: rect.bottom - position.y
        };

        event.currentTarget.setPointerCapture(event.pointerId);
        setIsDragging(true);
        event.preventDefault();
    };

    const handlePointerMove = (event) => {
        const drag = dragRef.current;

        if (!drag || drag.pointerId !== event.pointerId) return;

        const margin = 12;

        let x = drag.initialX + event.clientX - drag.startX;
        let y = drag.initialY + event.clientY - drag.startY;

        // Keep the modal within the browser window.
        const minX = margin - drag.baseLeft;
        const maxX = window.innerWidth - margin - drag.baseRight;
        const minY = margin - drag.baseTop;
        const maxY = window.innerHeight - margin - drag.baseBottom;

        x = Math.max(minX, Math.min(x, maxX));
        y = Math.max(minY, Math.min(y, maxY));

        setPosition({ x, y });
    };

    const handlePointerUp = (event) => {
        if (dragRef.current?.pointerId !== event.pointerId) return;

        dragRef.current = null;
        setIsDragging(false);
    };

    return (
        <div className="modal d-block" tabIndex="-1">
            <div
                ref={dialogRef}
                className="modal-dialog"
                style={{
                    transform: `translate(${position.x}px, ${position.y}px)`
                }}
            >
                <div className="modal-content">
                    <div
                        className="modal-header"
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        style={{
                            cursor: isDragging ? "grabbing" : "grab",
                            userSelect: "none",
                            touchAction: "none"
                        }}
                    >
                        <h5 className="modal-title">
                            {business.name}
                        </h5>

                        <button
                            type="button"
                            className="btn-close"
                            onClick={onClose}
                        ></button>
                    </div>

                    <div className="modal-body">
                        <Business business={business} />
                    </div>

                    <div className="modal-footer">
                        <div className="me-auto">
                            <strong>Want to view another business?</strong>
                            <small className="d-block text-muted">
                                Close this business window first, then select View Business on another listing.
                            </small>
                        </div>

                        <button
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
