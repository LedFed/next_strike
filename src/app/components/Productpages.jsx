import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
// import Slider from 'react-slick';
import { useCart } from '../context/CartProvider';
import Accordions from './Accordions';
import Popular from './Popular';
import ScrollToTop from './ScrollToTop';
import Link from 'next/link';
import { ProductGallery } from './ProductGallery';
// import ProductGallery from './ProductGallery';
// import ProductGallery from './ProductGallery'; 

export default function Productpages({ product }) {
    const { toggleCartItem, cart, products } = useCart();
    const [activeIndex, setActiveIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [currentImage, setCurrentImage] = useState('');
    const router = useRouter();
    // Функция для обработки клика по изображению `../img/${product.images.rows[0].filename}`
    const handleImgClick = (imgSrc) => {
        setCurrentImage(imgSrc);
    };

    useEffect(() => {
        setCurrentImage('');
    }, [router.asPath]
    );

    const texts = [
        { id: 1, title: 'Описание', content: `${product?.description || 'Нет описания'} ` },
        // { id: 1, title: 'Описание', content: 'Нет описания' },
        { id: 2, title: 'Как купить', content: 'Нажмите кнопку "Добавить в корзину" > Перейдите в корзину, проверьте выбранные товары и нажмите "Оформить заказ" > Дальше наш менджер свяжеться с вами ватсап или телеграм' },
        { id: 3, title: 'Возврат/Обмен', content: `${product.category === 'Салюты' ? 'Вся пиротехника не исключают брак. Для оформление возврата нужно предоставить видео работы и при необходимости сам товар.' : 'Вся пиротехника (гранаты, дымы, мины, выстрелы), подобно оригиналу, не исключают брак. Для замены такого товара достаточно предоставить видео или фотографии, на которых отсутствует кольцо (чика).'} ` },
        { id: 4, title: 'Доставка', content: 'После оплаты заказа мы собираем и упаковываем ваши товары. Заказ передается в службу доставки, которая осуществляет его транспортировку. Вы получите трек-номер для отслеживания статуса доставки вашего заказа.' },
    ];

    // const settings = {
    //     slidesToScroll: false,
    //     slidesToShow: 3,
    //     dots: false,
    //     infinite: false,
    //     responsive: [
    //         {
    //             breakpoint: 770,
    //             settings: {
    //                 dots: false,
    //                 infinite: false,
    //                 speed: 500,
    //                 slidesToShow: 2,
    //                 swipeToSlide: true,
    //                 slidesToScroll: 1,
    //             }
    //         },
    //     ]

    // }; 
    // Настройки для slider

    const handleTextClick = (index, description) => {
        setCurrentText(description);
        setActiveIndex(index);
    };

    const handleAddToCart = () => {
        toggleCartItem(product); // Вызываем функцию при добавлении товара
    };

    if (!product) {
        return <div> Загрузка... </div>
    }

    return (

        <>

            <ScrollToTop />
            <div className="current_card " key={product.id}>
                <div className="current_card_left">
                    <ProductGallery images={product.src}
                        rutubeId={product.rutube_id}
                        productName={product.name} />
                    {/* <img src={`../img/${product.src[0]}`}
                        alt={product.name}
                        className="main_img" /> */}

                    {/* <img  Настройки до добавление видео
                        src={currentImage ? `../img/${currentImage}` : `../img/${product.src[0]}`}
                        alt={product.name}
                        className="main_img" />
                    <div className="current_carusel">
                        {product.src.map((img, i) => (
                            <img
                                onClick={() => handleImgClick(img)}
                                key={i}
                                src={`../img/${img}`}
                                alt={product.name}
                                className="current_img" />
                        ))}

                    </div> */}
                </div>
                <div className="current_card_right">
                    <div className="current_block_column">
                        <h5 className="current_title">{product.name}</h5>
                        <p className="current_articul">{product.article || 'Пусто'}</p>
                    </div>
                    <div className="sale">Хит продаж</div> {/* Добавить акцию */}
                    <p className="current_price">{product.price}</p>
                    <div className="current_clue">Цена действительна только для интернет-магазина и может отличаться от цен в
                        розничных магазинах</div>

                    <div className={product?.unit ? "current_unit" : "current_unit none"}>Цена указана за 1шт</div>

                    <div className={cart.some(item => item.id === product.id) ? `btn active` : 'btn'} onClick={handleAddToCart}>
                        {cart.some(item => item.id === product.id) ? 'Удалить из корзины' : "Добавить в корзину"}</div>

                    <div className="current_chapter_mobile">
                        <Accordions key={product.id} items={texts} />
                    </div>

                    <div className="current_chapter"  >
                        {texts.map((item, i) => (
                            <p
                                key={item.id}
                                className={`current_text ${activeIndex === i ? 'active' : ''}`}
                                onClick={() => handleTextClick(i, item.content)}
                            >{item.title}</p>
                        ))}
                    </div>

                    {/* <Slider {...setting} className="current_chapter"> аналог информационного блока 
                        <div>   <p className="current_text active">Описание</p></div>
                        <div><p className="current_text">Как купить</p></div>
                        <div>   <p className="current_text">Возврат/Обмен</p></div>
                        <div>       <p className="current_text">Доставка</p></div>
                    </Slider> */}

                    <p className="current_descript">{currentText || product.description}</p>

                    <div className="current_contacts">
                        <p className="current_info">Мы будем рады ответить на все Ваши вопросы в любом удобном мессенджере:</p>
                        <div className="current_links">
                            <Link href="https://t.me/strikeopss" className="current_link">Telegram</Link>
                            <a href="" className="current_link">Whatsapp </a>
                            <Link className="number" href="tel:+ 7 9(535)-530-53">+7(996)-232-34-75</Link>
                        </div>
                    </div>
                </div>
            </div>

            <Popular mas={products}></Popular>

        </>

    )
}
