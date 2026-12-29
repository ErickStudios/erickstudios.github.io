
const ozokiSuko = ake.kisoniEkioWokio('ozokiSuko')

ozokiSuko.gikozaoSuko('koriza', (ev) => {
    let zikrizi = ev.zikrizi.trim();

    if (zikrizi.startsWith('oka ake ')) {
        let wokio = zikrizi.slice(8);
        ake.zikrizi.push({
            "elementType": "text",
            "letterSize": 16,
            "text": `oka ${wokio} kiwoka koiko`
        });
    }
    else if (zikrizi === 'oka' || zikrizi === 'oka ookzao') {
        ake.zikrizi.push({
            "elementType": "text",
            "letterSize": 16,
            "text": `oka akeki kizoni kawoza`
        });
    }
    else if (zikrizi === 'eud kawoza') {
        let kawoza = new Date();
        ake.zikrizi.push({
            "elementType": "text",
            "letterSize": 16,
            "text": `${kawoza.getHours()} ${kawoza.getMinutes()} ${kawoza.getSeconds()}`
        });
    } 
    else if (zikrizi === 'kiwoka gazike wakza') {
        ake.zikrizi.push({
            "elementType": "text",
            "letterSize": 16,
            "text": `zorike wakza`
        }, {
            "elementType": 'text',
            "letterSize": 16,
            "text": "wakzaki gakiz kodiguzde 1 daka 1 okiokei 2"
        },
        {
            "elementType": 'text',
            "letterSize": 16,
            "text": "gakaozi gakiz kodiguzde 1 daka 3 okiokei 35"
        },);
    }
    else {
        if (!zikrizi.startsWith('goww ')) {
            zikrizi = 'goww ' + zikrizi;
        }
        ake.ozoki(ozoki(zikrizi + ' '));
    }
})