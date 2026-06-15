const FormModule = {
    submit: async (url, data, onSuccess, onError) => {
        if (window.LoadingModule) window.LoadingModule.show();

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': FormModule.getCookie('csrftoken')
                },
                body: JSON.stringify(data)
            });

            const contentType = response.headers.get("content-type");
            let result;
            if (contentType && contentType.indexOf("application/json") !== -1) {
                result = await response.json();
            } else {
                const text = await response.text();
                throw new Error("服务器返回了非预期的格式 (HTTP " + response.status + ")");
            }

            if (response.ok) {
                if (onSuccess) onSuccess(result);
            } else {
                if (onError) onError(result);
                else if (window.NotifyModule) window.NotifyModule.show(result.message || '操作失败');
            }
        } catch (error) {
            console.error('Request failed:', error);
            if (window.NotifyModule) window.NotifyModule.show('网络连接错误');
        } finally {
            if (window.LoadingModule) window.LoadingModule.hide();
        }
    },

    getCookie: (name) => {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }
};

window.FormModule = FormModule;
