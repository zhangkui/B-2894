const NotifyModule = {
    show: (message, duration = 3000) => {
        const container = document.getElementById('notify-container');
        const item = document.createElement('div');
        item.className = 'notify-item';
        item.textContent = message;
        container.appendChild(item);

        setTimeout(() => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(100%)';
            setTimeout(() => item.remove(), 300);
        }, duration);
    },

    confirm: (message, onConfirm) => {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.innerHTML = `
            <div class="modal-content">
                <p>${message}</p>
                <div class="modal-actions">
                    <button class="btn btn-outline" id="modal-cancel">取消</button>
                    <button class="btn btn-primary" id="modal-confirm">确定</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        document.getElementById('modal-cancel').onclick = () => overlay.remove();
        document.getElementById('modal-confirm').onclick = () => {
            overlay.remove();
            onConfirm();
        };
    }
};

window.NotifyModule = NotifyModule;
