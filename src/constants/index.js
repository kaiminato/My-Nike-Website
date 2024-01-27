import { facebook, instagram, shieldTick, support, truckFast, twitter } from "../assets/icons";
import { bigShoe1, bigShoe2, bigShoe3, customer1, customer2, shoe4, shoe5, shoe6, shoe7, thumbnailShoe1, thumbnailShoe2, thumbnailShoe3 } from "../assets/images";

export const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about-us", label: "About Us" },
    { href: "#products", label: "Products" },
    { href: "#contact-us", label: "Contact Us" },
];

export const shoes = [
    {
        thumbnail: thumbnailShoe1,
        bigShoe: bigShoe1,
    },
    {
        thumbnail: thumbnailShoe2,
        bigShoe: bigShoe2,
    },
    {
        thumbnail: thumbnailShoe3,
        bigShoe: bigShoe3,
    },
];

//Basic array of objects containing the value and the label properties
export const statistics = [
    { value: '1k+', label: 'Brand Partners' },
    { value: '500+', label: 'Store Locations' },
    { value: '250k+', label: 'Happy Customers' },
];

export const products = [
    {
        imgURL: shoe4,
        name: "Nike Air Jordan Classic",
        price: "$200.20",
    },
    {
        imgURL: shoe5,
        name: "Nike Air Jordan Premium",
        price: "$210.20",
    },
    {
        imgURL: shoe6,
        name: "Nike Air Jordan Elite",
        price: "$220.20",
    },
    {
        imgURL: shoe7,
        name: "Nike Air Jordan Signature",
        price: "$230.20",
    },
];

export const services = [
    {
        imgURL: truckFast,
        label: "Complimentary Shipping",
        subtext: "Enjoy hassle-free shopping with our free shipping on all orders."
    },
    {
        imgURL: shieldTick,
        label: "Protected Payments",
        subtext: "Shop with confidence using our advanced secure payment systems."
    },
    {
        imgURL: support,
        label: "24/7 Customer Support",
        subtext: "Our expert team is ready to help you whenever you need assistance."
    },
];

export const reviews = [
    {
        imgURL: customer1,
        customerName: 'Morich Brown',
        rating: 4.5,
        feedback: "Outstanding craftsmanship and exceptional quality that went beyond what I anticipated. Absolutely worth recommending to others!"
    },
    {
        imgURL: customer2,
        customerName: 'Lota Mongeskar',
        rating: 4.5,
        feedback: "These shoes surpassed all my expectations in both comfort and style. I'm already planning my next purchase!"
    }
];


export const footerLinks = [
    {
        title: "Collections",
        links: [
            { name: "Air Force Series", link: "/" },
            { name: "Air Max Collection", link: "/" },
            { name: "Jordan Series", link: "/" },
            { name: "Running Shoes", link: "/" },
            { name: "Basketball Shoes", link: "/" },
            { name: "Lifestyle Footwear", link: "/" },
        ],
    },
    {
        title: "Support",
        links: [
            { name: "About Us", link: "/" },
            { name: "Frequently Asked Questions", link: "/" },
            { name: "Shipping Information", link: "/" },
            { name: "Privacy Policy", link: "/" },
            { name: "Return Policy", link: "/" },
        ],
    },
    {
        title: "Contact Us",
        links: [
            { name: "support@nike.com", link: "mailto:support@nike.com" },
            { name: "+1 (555) 486-2354", link: "tel:+15554862354" },
        ],
    },
];

export const socialMedia = [
    { src: facebook, alt: "facebook logo" },
    { src: twitter, alt: "twitter logo" },
    { src: instagram, alt: "instagram logo" },
];