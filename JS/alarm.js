var alarm ={
    aNow : null,

    init : () => {
        alarm.aNow = document.getElementById('aNow');

        setInterval(alarm.tick, 1000);
    },
};

window.addEventListener('load', alarm.init);