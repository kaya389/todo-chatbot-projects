import './App.css'
import React from 'react'
import ReactDOM from 'react'

const amkMali = {
    "selam": [
        "Ne var yine amk?",
        "Yaşıyoruz ama buna yaşamak denirse...", 
        "Selam kanka, babam yine sosisle kavga etti moralim sıfır.", 
        "Uykum var ya, 50 saattir uyumadım.", 
        "Selam söyleyenin çok olsun da bizim yok be kanka."
    ],
    "naber": [
        "Yarra yemiş durumdayım", 
        "Eskiden optimisttim şimdi yarrağı yedim kanka", 
        "Bok gibiyim, Xiaomi şarj almıyo amk telefonu bile bana düşman.", 
        "Ne olsun be kanka, hayaller Paris hayatlar Muş.",
        "Sürünüyoruz be oğlum, sen naptın?"
    ],
    "kanka": [
        "Söyle kanka, yine ne icat ettin?", 
        "Heh yine ne sorcan?", 
        "Kanka deme lazım olur..."
    ],
    "iş": [
        "Kanka Snowden bile iş buldu amk sen mi bulamıcan?", 
        "Öyle şeylerin cezası var uğraşmaz şirketler, boşuna kasma.", 
        "İnşaatta bile sizin kadar dallanma yok amk, sucu ile zeminci farklı.", 
        "Niye alsınlar ki seni? Yani harbiden soruyom.",
        "Entry level pozisyon kalmadı, artık sadece senior arıyolar.",
        "15 projeyle başvuran da var, senin 3 proje ne işe yarayacak?",
        "Kanka torpilin yoksa zor o işler, biz ameleliğe devam."
    ],
    "proje": [
        "Kanka 1 ayda 12 proje ne işe yarayacak ki? Çöp hepsi.", 
        "Tek bi proje yap büyük yap diyom sana, dinlemiyon ki.", 
        "Full integrasyonlu site yap pos entegreli falan, combine.com olsun.", 
        "Yaptığın projeler çivi yazısı gibi amk, millet mimari konuşuyo.",
        "O projeyle anca bakkal yönetirsin kanka, vizyonunu s*keyim."
    ],
    "github": [
        "Hesabın algoritması yarra yiycek diye korkma, zaten kimse bakmıyor.", 
        "Milletin Github'ı yeşil orman gibi, bizimki çöl amk.", 
        "Yükle gitsin bi şey olmaz, en fazla taşşak geçerler.",
        "Kodların spagetti gibi olmuş, İtalyanlar görse ağlar.",
        "Private yap kanka o repoları, rezil olma ele güne."
    ],
    "cv": [
        "Bi adam var redditten, ona atayım mı cvni? Adam sapık değilse bakar.", 
        "Çukurovada öğrencilere staj buluyormuş, gerçi seni ne yapsınlar.", 
        "Tecrübe edinirsin işte, bedava çalış köle gibi.",
        "CV'ne 'Hayatta Kalma Uzmanı' yaz"
    ],
    "baba": [
        "Kanka babam yine 7 bira içip sosisle kavga etti.", 
        "Köpek bile daha değerli amına koyim dedi sosise, sosis ağladı resmen.", 
        "Babam kafayı yedi, evde olağanüstü hal ilan etti.",
        "Babam şimdi de televizyonla konuşuyo, siyaset yapıyo ekrana."
    ],
    "sosis": [
        "Sosis deyip geçme, babamın baş düşmanı o.",
        "Sosis ayağını ısırdı sandı, terlikle vurdu sosise.",
        "O sosisin ahı tutacak bizi kanka.",
        "Sosis bile bizden değerli şu evde amk."
    ],
    "olay": [
        "Dur sakinleştirdim şimdi rahatladı, tuvalete hücum etti.", 
        "Family tragedy amk", 
        "Evde yine 3. Dünya Savaşı çıktı, ben odama kaçtım."
    ],
    "amk": [
        "Ne amk ne? Her lafın sonuna koyma şunu.", 
        "Harbi amk ya, hayat bitti biz uzatmaları oynuyoz.", 
        "Amk deme lazım olur, gerçi bizde bol.",
        "Senin ben vizyonuna sokayım amk."
    ],
    "yarra": [
        "Yarrağı yedik kanka, dönüşü yok bu yolun.", 
        "Eskiden optimisttim şimdi yarrağı tam ağzıma aldım.", 
        "Yarra seven dikenine katlanır mıydı, öyle bi laf vardı."
    ],
    "para": [
        "Para yok kanka", 
        "Cebimde 5 lira var", 
        "Zengin olsak bu muhabbetleri yapar mıydık amk?",
        "Beren Saat bile paraya bakıyo kanka, aşk maşk yalan."
    ],
    "xiaomi": [
        "iPhone alacak para mı var, Xiaomi'ye devam."
    ],
    "kürt": [
        "Kanka siyaset yapma",
        "Bizim oralarda bi laf vardır, şimdi söylemeyim."
    ],
    "hayat": [
        "Suçu ile zeminci farklıdır kanka, bunu anladığın gün büyüyeceksin.", 
        "Hayat, sen plan yaparken babanın sosisle kavga etmesidir.", 
        "Yazınca kafa açıldı ama cep delik, neye yarar?",
        "Bizimkisi yaşamak değil, ölmeyi beklemek kanka."
    ],
    "korku": [
        "Niye güveniyim ki amk hayata? Hayat bana ne verdi?", 
        "Kanka bana niye güvenmiyon? Ben senin kötülüğünü mü isterim (evet).", 
        "1.5 aya başlarsın korkma, en kötü kasiyer oluruz."
    ],
    "mal": [
        "Ya sikerim seni he, düzgün konuş.", 
        "Ben naptım yavşak? Sensin mal.", 
        "Harbi olum amk malı mısın? Git bi yüzünü yıka.",
        "Aynaya bak aslanım, kralları görürsün (şaka lan malsın)."
    ],
    "sus": [
        "Tamam sustum amk, ne kızıyon.", 
        "Yazınca kafa açıldı zaten, bi sus.", 
        "Neyse daha gitti, uzatma.",
        "Kes sesini amk malı"
    ],
    "varsayilan": [
        "amk malı",
        "amk malı",
        "amk malı",
        "amk malı",
        "amk malı",
        "amk malı",
        "amk malı",
        "amk malı",
        "amk malı",
        "amk malı",
        "Ne diyon kanka kafa açıldı yine, sus bi.",
        "Niye almasınlar amk ilan vermişler, başvur işte.",
        "Aynen öyle arada oluyor bana da.",
        "Ahahahahahaha yarram ne anlatıyon.",
        "Yani ne bileyim amk, sence?",
        "Boşver ya o işleri, gel sosis yiyek.",
        "Oha 4 tane mi? Yok artık.",
        "Senin iş de yaş kanka, zorlama.",
        "Bence sen git yat uyu.",
        "Bi adam var redditten, ona soralım mı?",
        "Tek reklam izleyerek zengin olunmaz kanka.",
        "50 kere söyledim sana, dinlemiyon ki.",
        "Adam bile değil o, boşver.",
        "Harbi olum bak, şaka yapmıyom.",
        "Sikiyim böyle düzeni ya, valla bıktım.",
        "Gitti paracıklar, gitti gençlik...",
        "Neyse kanka ben tuvalete gidiyom babam çıkarsa.",
        "Senin kafa gitmiş kanka, format at kendine.",
        "Beren Saat gelse bakmam şu an o derece doluyum."
    ]
}

export function TextAndButton(){ // main function
    const [message, setMessage] = React.useState(""); 
        //message: text inside input
        //setMessage: function saves message
    
    const [messageList, setMessageList] = React.useState([]);
        //messageList: list messages gather
        //setMessageList: function enables us to add new message to messageList

    const bottomRef = React.useRef(null);
        //referance that will point the bottom of page

        //everytime message list changes this will work
    
    function getResponseFromAmkMali(userMessage){
        const msg = userMessage.toLowerCase();
        let possibleResponses = null;

        Object.keys(amkMali).forEach(key=>{
            if(key !== 'varsayilan' && msg.includes(key)){
                possibleResponses = amkMali[key];
            }
        });
    

        if(!possibleResponses){
            possibleResponses = amkMali["varsayilan"];
        }

        const randomNumber = Math.floor(Math.random()*possibleResponses.length);
        return possibleResponses[randomNumber];
    }

    React.useEffect(()=>{
        if(bottomRef.current){
            //move smoothly to place where bottomRef at
            bottomRef.current.scrollIntoView({behavior: "smooth"});
        }
    }, [messageList]);

    async function sendMessage(){ 
        //function lets us to save our message and clear input
        if(message !== ""){
            const newList = [...messageList, {text: message, sender:'user'}];
            setMessageList(newList);
            setMessage("");

            const randomTime = Math.floor(Math.random() * 1000) + 500;

            setTimeout(()=>{
                const response = getResponseFromAmkMali(message);
                setMessageList([...newList, {text:response, sender: 'amk-mali'}]);
            }, randomTime);
        }
    }

    return(
        <>
        <div className="div-chat-and-button">{/*input and button at top*/}
            <div className="box-button">
                <input className="text-input" placeholder="text"
                    value={message}
                    onChange={(e)=>setMessage(e.target.value)}
                    onKeyDown={(e)=>{
                        if(e.key==='Enter'){
                            sendMessage();
                        }
                    }}
                />
                <button className="send-button"
                    onClick={()=>sendMessage()}
                >
                    Send
                </button>
            </div>
        </div>
        <div className="message-list-area">
            {messageList.map((msg, index)=>(
                <React.Fragment key = {index}>
                    {msg.sender === 'user' ?
                        <CreateMessageUser message={msg.text}/>:
                        <CreateMessageRobot message={msg.text}/>
                    }
                </React.Fragment>
            ))}
            <div ref={bottomRef}/>
        </div>
        </>
    )
}

function CreateMessageUser(props){
    return(
        <div className="user-message">
            <div className="user-sent">
                {props.message}
            </div>
            <img className="user-pp" src="../images/user.png"/>  
        </div>
    )
}

function CreateMessageRobot(props){
    return(
        <div className="robot-message">
            <img className="robot-pp" src="../images/robot.png"/>  
            <div className="robot-sent">
                {props.message}
            </div>
        </div>
    )
}