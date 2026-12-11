let ban = document.querySelector(".top")

const baner = async () => {
    try {
        let ghjk = await axios.get("http://localhost:3000/site")
        if (ghjk.status === 200) {
            ban.innerHTML += `
            <img src="${ghjk.data.topBanner}" alt="" class="stake">

            <!-- ========== هدر ========== -->
            <header class="site-header">
                <a class="site-header__logo" href="#">
                    <img src="${ghjk.data.logo}" alt="digikala">
                </a>

                <input class="site-header__search" type="search" name="search" id="search" placeholder="${ghjk.data.searchPlaceholder}" aria-label="جستجو">

                <div class="site-header__actions">
                    <button class="site-header__icon" type="button" aria-label="اعلان‌ها">
                        <i class="fa fa-bell" aria-hidden="true"></i>
                    </button>
                    <button class="site-header__login" type="button">
                        <i class="fa fa-user" aria-hidden="true"></i>
                        ${ghjk.data.loginText}
                    </button>
                    <span class="site-header__divider" aria-hidden="true"></span>
                    <a class="site-header__icon" href="#" aria-label="سبد خرید">
                        <i class="fa fa-shopping-cart" aria-hidden="true"></i>
                    </a>
                </div>
            </header>
            `
        }
    } catch (error) {
        console.log(error.message)
    }
}
baner();

let divmenu = document.querySelector(".box3")

const menu = async () => {
    try {
        let res = await axios.get("http://localhost:3000/menu")
        if (res.status === 200) {
            res.data.map((m, i) => {
                divmenu.innerHTML += `
                ${i > 0 && m.group !== res.data[i - 1].group ? `<span class="bn">|</span>` : ""}
                <li>
                    ${m.icon ? `<i class="fa ${m.icon}"></i>` : ""}
                    <a ${m.primary ? `class="df"` : ""} href="${m.href}">${m.label}</a>
                </li>
                `
            })
        }
    } catch (error) {
        console.log(error.message)
    }
}
menu();

let nmk = document.querySelector(".rtx")
const deep = async()=>{
    try {
        let ghj = await axios.get("http://localhost:3000/heroSlides")
        if (ghj.status===200) {
            nmk.innerHTML +=`
            <img src="${ghj.data[0].image}" alt="${ghj.data[0].alt}" style="width:100%; height:100%; object-fit:cover; border-radius:28px; display:block;">
            `
            
            
        }
    } catch (error) {
        console.log(error.message);
        
    }
}
deep();
let divshow = document.querySelector(".mySwiper .swiper-wrapper")
const hero = async()=>{
    try {
        let res = await axios.get("http://localhost:3000/heroSlides")
        if (res.status===200) {
            res.data.map((slide)=>{
                divshow.innerHTML +=`
                <div class="swiper-slide">
                <img src="${slide.image}" alt="${slide.alt}" >
                </div>
                `

            })
            new Swiper('.mySwiper', {
                slidesPerView: 1,
                spaceBetween: 30,
                loop: true,
                pagination: { el: '.mySwiper .swiper-pagination', clickable: true },
                navigation: {
                    nextEl: '.mySwiper .swiper-button-next',
                    prevEl: '.mySwiper .swiper-button-prev',
                },
                autoplay: { delay: 3000, disableOnInteraction: false },
            })
            
        }
    } catch (error) {
        console.log(error.message);
        
        
    }
}
hero()

let divstory = document.querySelector(".dr ")

const story = async()=>{
    try {
        let res = await axios.get("http://localhost:3000/stories")
        if (res.status===200) {
            res.data.map((sdf)=>{
                divstory.innerHTML +=`
                <div class="a">
                    <div ${sdf.image ? `style="background-image:url('${sdf.image}'); background-size:cover; background-position:center; background-repeat:no-repeat"` : ""}></div>
                    <span>${sdf.label}</span>
                </div>
                `

            })
            
        }
    } catch (error) {
        console.log(error.message);
        
        
    }

}
story()

let divsh = document.querySelector(".gh .swiper-wrapper") 

const sh = async()=>{
    try {
        let res = await axios.get("http://localhost:3000/offerSections")
        if (res.status===200) {
            res.data.find((item) => item.slug === "amazing").products.map((p)=>{
                divsh.innerHTML +=`
                <div class="swiper-slide">
                    <img src="${p.image}" alt="${p.title}">
                    <p class="lp">${p.title}</p>
                    <strong class="efr">${p.price.toLocaleString("fa-IR")} تومان</strong>
                </div>
                `

            })

            divsh.innerHTML +=`
            <div class="swiper-slide">
                <button class="vb">
                    <i class="fa fa-arrow-left"></i>
                    <p class="kl">مشاهده همه</p>
                </button>
            </div>
            `

            new Swiper(".gh .amazingSwiper", {
                slidesPerView: 5,
                spaceBetween: 4,
                pagination: { el: ".gh .swiper-pagination", clickable: true },
            })

        }
        
    } catch (error) {
        console.log(error.message);
        
        
    }
}
sh()

let divsh1 = document.querySelector(".gh1 .swiper-wrapper") 

const sh1 = async()=>{
    try {
        let res = await axios.get("http://localhost:3000/offerSections")
        if (res.status===200) {
            res.data.find((item) => item.slug === "supermarket").products.map((p)=>{
                divsh1.innerHTML +=`
                <div class="swiper-slide">
                    <img src="${p.image}" alt="${p.title}">
                    <p class="lp">${p.title}</p>
                    <strong class="efr">${p.price.toLocaleString("fa-IR")} تومان</strong>
                </div>
                `

            })

            divsh1.innerHTML +=`
            <div class="swiper-slide">
                <button class="vb">
                    <i class="fa fa-arrow-left"></i>
                    <p class="kl">مشاهده همه</p>
                </button>
            </div>
            `

            new Swiper(".gh1 .amazingSwiper", {
                slidesPerView: 5,
                spaceBetween: 4,
                pagination: { el: ".gh1 .swiper-pagination", clickable: true },
            })

        }
        
    } catch (error) {
        console.log(error.message);
        
        
    }
}
sh1();

let divitems = document.querySelector(".items")

const items = async () => {
    try {
        let res = await axios.get("http://localhost:3000/banners")
        if (res.status === 200) {
            res.data.filter((b) => b.group === "row-1").map((item) => {
                divitems.innerHTML += `
                <div style="background-image:url('${item.image}'); background-size:cover; background-position:center; background-repeat:no-repeat; border-radius:30px; position:relative; top:10px; width:350px; height:250px;"></div>
                `
            })
        }
    } catch (error) {
        console.log(error.message)
    }
}
items();

let divitemes = document.querySelector(".itemes")

const itemes = async () => {
    try {
        let res = await axios.get("http://localhost:3000/banners")
        if (res.status === 200) {
            res.data.filter((b) => b.group === "row-2").map((item) => {
                divitemes.innerHTML += `
                <div style="background-image:url('${item.image}'); background-size:cover; background-position:center; background-repeat:no-repeat; border-radius:30px; position:relative; top:10px; width:350px; height:250px;"></div>
                `
            })
        }
    } catch (error) {
        console.log(error.message)
    }
}
itemes();

let divbmw = document.querySelector(".bmw")

const bmw = async () => {
    try {
        let res = await axios.get("http://localhost:3000/categories")
        if (res.status === 200) {
            res.data.slice(0, 9).map((cat) => {
                divbmw.innerHTML += `
                <div style="width:120px; height:120px; border-radius:50%; background-color:#DADADA; background-image:url('${cat.image}'); background-size:cover; background-position:center; background-repeat:no-repeat;">
                    <div style="position:relative; top:120px; display:flex; justify-content:center; white-space:nowrap; font-family:dg; font-size:small;">${cat.label}</div>
                </div>
                `
            })
        }
    } catch (error) {
        console.log(error.message)
    }
}
bmw();

let divbmw2 = document.querySelector(".bmw2")

const bmw2 = async () => {
    try {
        let res = await axios.get("http://localhost:3000/categories")
        if (res.status === 200) {
            res.data.slice(9, 18).map((cat) => {
                divbmw2.innerHTML += `
                <div style="width:120px; height:120px; border-radius:50%; background-color:#DADADA; background-image:url('${cat.image}'); background-size:cover; background-position:center; background-repeat:no-repeat;">
                    <div style="position:relative; top:120px; display:flex; justify-content:center; white-space:nowrap; font-family:dg; font-size:small;">${cat.label}</div>
                </div>
                `
            })
        }
    } catch (error) {
        console.log(error.message)
    }
}
bmw2();

let fgh = document.querySelectorAll(".book")

const book = async () => {
    try {
        let fjg = await axios.get("http://localhost:3000/banners")
        let groups = ["pair-1", "pair-2", "pair-3"]
        fgh.forEach((box, i) => {
            fjg.data.filter((b) => b.group === groups[i]).map((item) => {
                box.innerHTML += `
                <div style="background-image:url('${item.image}'); background-repeat:no-repeat; background-size:700px 300px; background-position:center; background-color:#5AAF0E; border-radius:20px; position:relative; top:20px; width:1000px; height:300px;"></div>
                `
            })
        })
    } catch (error) {
        console.log(error.message)
    }
}
book()

let vit = document.querySelector('.oop .swiper-wrapper')

const vita = async () => {
    try {
        let vitamin = await axios.get("http://localhost:3000/vitamins")
        if (vitamin.status === 200) {
            vitamin.data.map((b) => {
                vit.innerHTML += `
                <div class="swiper-slide" style="background:white; border:1px solid #e0e0e6; border-radius:10px; flex-direction:column; gap:8px; padding:10px; box-sizing:border-box; height:auto;">
                    <img src="${b.image}" alt="${b.title}" style="width:100%; height:110px; object-fit:contain;">
                    <p style="font-size:14px; color:#333; margin:0;">${b.title}</p>
                    <strong style="font-size:14px; color:#333;">${b.price.toLocaleString("fa-IR")} تومان</strong>
                </div>
                `
            })
            new Swiper(".cafeeSwiper", {
                slidesPerView: 6,
                spaceBetween: 10,
                grabCursor: true,
                freeMode: true,
            })
        }
    } catch (error) {
        console.log(error.message)
    }
}
vita()

let divbrand = document.querySelector(".cafeSwiper .swiper-wrapper")

const brand = async () => {
    try {
        let res = await axios.get("http://localhost:3000/brands")
        if (res.status === 200) {
            res.data.map((b) => {
                divbrand.innerHTML += `
                <div class="swiper-slide" style="background:white; border:1px solid #e0e0e6; border-radius:10px; flex-direction:column; gap:8px;">
                    <img src="${b.image}" alt="${b.name}" style="width:80%; height:70px; object-fit:contain;">
                    <span style="font-size:14px; color:#333;">${b.name}</span>
                </div>
                `
            })
            new Swiper(".cafeSwiper", {
                slidesPerView: 9,
                spaceBetween: 10,
                pagination: { el: ".cafeSwiperPagination", clickable: true },
            })
        }
    } catch (error) {
        console.log(error.message)
    }
}
brand();

let por = document.querySelector(".topSwiperNew .swiper-wrapper")

const porfo =async()=>{
    try {
        let res = await axios.get("http://localhost:3000/topSellers")
        if (res.status===200) {
            for (let i = 0; i < res.data.length; i += 3) {
                let col = res.data.slice(i, i + 3)
                por.innerHTML +=`
                <div class="swiper-slide">
                    ${col.map((p) => `
                    <div class="topProductNew">
                        <span>${p.rank}</span>
                        <img src="${p.image}" alt="${p.title}">
                        <p>${p.title}</p>
                    </div>
                    `).join("")}
                </div>
                `
            }
            new Swiper(".topSwiperNew", {
                slidesPerView: 3,
                spaceBetween: 20,
                grabCursor: true,
            })
        }
        
        
    } catch (error) {
        console.log(error.message);
        
        
    }
}
porfo();

let mah = document.querySelector(".nmb")

const jkl = async()=>{
    try {
        let bgh = await axios("http://localhost:3000/products")
        if (bgh.status===200) {
            bgh.data.map((nm)=>{
                mah.innerHTML +=`
                <article class="product-card" data-id="1">
                    <div class="product-card__media">
                    <img class="product-card__image" src="${nm.image}" alt="${nm.title}">
                    <span class="product-card__discount">٪۱۵</span>
                    </div>
                    <h3 class="product-card__title">${nm.title}</h3>
                    <p class="product-card__description">${nm.description}</p>
                    <p class="product-card__price">${nm.price}<small>تومان</small></p>
                    </article>
                `
            })
            
        }
        
    } catch (error) {
        console.log(error.message);
        
    }
}
jkl();