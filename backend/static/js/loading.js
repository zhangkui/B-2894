const LoadingModule = {
    show: () => {
        document.getElementById('loading-overlay').classList.remove('hidden');
    },
    hide: () => {
        document.getElementById('loading-overlay').classList.add('hidden');
    }
};

window.LoadingModule = LoadingModule;
