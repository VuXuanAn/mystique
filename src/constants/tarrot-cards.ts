export interface TarotCard {
    id: string;
    number: string;
    name: string;
    viName: string;
    keyword: string;
    image: string;
    suit?: 'Major' | 'Wands' | 'Cups' | 'Swords' | 'Pentacles';
}

const BASE_IMAGE_URL = "/images/cards/";

export const MAJOR_ARCANA: TarotCard[] = [
    { id: "the-fool", number: "0", name: "The Fool", viName: "Chàng Ngốc", keyword: "Khởi đầu mới, ngây thơ, tự do", image: `${BASE_IMAGE_URL}m00.jpg`, suit: "Major" },
    { id: "the-magician", number: "I", name: "The Magician", viName: "Ảo Thuật Gia", keyword: "Sáng tạo, sức mạnh, ý chí", image: `${BASE_IMAGE_URL}m01.jpg`, suit: "Major" },
    { id: "the-high-priestess", number: "II", name: "The High Priestess", viName: "Nữ Tư Tế", keyword: "Trực giác, bí ẩn, tiềm thức", image: `${BASE_IMAGE_URL}m02.jpg`, suit: "Major" },
    { id: "the-empress", number: "III", name: "The Empress", viName: "Nữ Hoàng", keyword: "Nuôi dưỡng, sinh sôi, trù phú", image: `${BASE_IMAGE_URL}m03.jpg`, suit: "Major" },
    { id: "the-emperor", number: "IV", name: "The Emperor", viName: "Hoàng Đế", keyword: "Quyền lực, cấu trúc, kỷ luật", image: `${BASE_IMAGE_URL}m04.jpg`, suit: "Major" },
    { id: "the-hierophant", number: "V", name: "The Hierophant", viName: "Giáo Hoàng", keyword: "Truyền thống, niềm tin, tâm linh", image: `${BASE_IMAGE_URL}m05.jpg`, suit: "Major" },
    { id: "the-lovers", number: "VI", name: "The Lovers", viName: "Tình Nhân", keyword: "Hòa hợp, lựa chọn, gắn kết", image: `${BASE_IMAGE_URL}m06.jpg`, suit: "Major" },
    { id: "the-chariot", number: "VII", name: "The Chariot", viName: "Cỗ Xe", keyword: "Quyết tâm, kiểm soát, chiến thắng", image: `${BASE_IMAGE_URL}m07.jpg`, suit: "Major" },
    { id: "strength", number: "VIII", name: "Strength", viName: "Sức Mạnh", keyword: "Can đảm, kiên nhẫn, sức mạnh nội tâm", image: `${BASE_IMAGE_URL}m08.jpg`, suit: "Major" },
    { id: "the-hermit", number: "IX", name: "The Hermit", viName: "Ẩn Sĩ", keyword: "Soi sáng, nội tâm, cô độc", image: `${BASE_IMAGE_URL}m09.jpg`, suit: "Major" },
    { id: "wheel-of-fortune", number: "X", name: "Wheel of Fortune", viName: "Bánh Xe Số Phận", keyword: "Thay đổi, may mắn, bước ngoặt", image: `${BASE_IMAGE_URL}m10.jpg`, suit: "Major" },
    { id: "justice", number: "XI", name: "Justice", viName: "Công Lý", keyword: "Công bằng, sự thật, luật lệ", image: `${BASE_IMAGE_URL}m11.jpg`, suit: "Major" },
    { id: "the-hanged-man", number: "XII", name: "The Hanged Man", viName: "Người Treo", keyword: "Hy sinh, góc nhìn mới, tạm dừng", image: `${BASE_IMAGE_URL}m12.jpg`, suit: "Major" },
    { id: "death", number: "XIII", name: "Death", viName: "Cái Chết", keyword: "Kết thúc, chuyển hóa, buông bỏ", image: `${BASE_IMAGE_URL}m13.jpg`, suit: "Major" },
    { id: "temperance", number: "XIV", name: "Temperance", viName: "Chân Lý", keyword: "Cân bằng, kiên nhẫn, điều độ", image: `${BASE_IMAGE_URL}m14.jpg`, suit: "Major" },
    { id: "the-devil", number: "XV", name: "The Devil", viName: "Ác Quỷ", keyword: "Ràng buộc, dục vọng, vật chất", image: `${BASE_IMAGE_URL}m15.jpg`, suit: "Major" },
    { id: "the-tower", number: "XVI", name: "The Tower", viName: "Tòa Tháp", keyword: "Sụp đổ, hỗn loạn, thức tỉnh", image: `${BASE_IMAGE_URL}m16.jpg`, suit: "Major" },
    { id: "the-star", number: "XVII", name: "The Star", viName: "Ngôi Sao", keyword: "Hy vọng, niềm tin, cảm hứng", image: `${BASE_IMAGE_URL}m17.jpg`, suit: "Major" },
    { id: "the-moon", number: "XVIII", name: "The Moon", viName: "Mặt Trăng", keyword: "Ảo giác, lo âu, tiềm thức", image: `${BASE_IMAGE_URL}m18.jpg`, suit: "Major" },
    { id: "the-sun", number: "XIX", name: "The Sun", viName: "Mặt Trời", keyword: "Thành công, niềm vui, sức sống", image: `${BASE_IMAGE_URL}m19.jpg`, suit: "Major" },
    { id: "judgement", number: "XX", name: "Judgement", viName: "Phán Xét", keyword: "Tỉnh ngộ, đánh giá, tái sinh", image: `${BASE_IMAGE_URL}m20.jpg`, suit: "Major" },
    { id: "the-world", number: "XXI", name: "The World", viName: "Thế Giới", keyword: "Hoàn thiện, thành tựu, du hành", image: `${BASE_IMAGE_URL}m21.jpg`, suit: "Major" },
];

const generateMinorArcana = (suit: 'Wands' | 'Cups' | 'Swords' | 'Pentacles', prefix: string) => {
    const cards: TarotCard[] = [];
    const suitNamesVI: Record<string, string> = {
        Wands: "Gậy",
        Cups: "Cốc",
        Swords: "Kiếm",
        Pentacles: "Tiền",
    };

    const courtNamesVI: Record<number, string> = {
        1: "Ace",
        11: "Page",
        12: "Knight",
        13: "Queen",
        14: "King",
    };

    for (let i = 1; i <= 14; i++) {
        const numStr = i.toString().padStart(2, '0');
        let name = `${i} of ${suit}`;
        let viName = `Lá ${i} ${suitNamesVI[suit]}`;

        if (i === 1) {
            name = `Ace of ${suit}`;
            viName = `Ace of ${suitNamesVI[suit]}`;
        } else if (i === 11) {
            name = `Page of ${suit}`;
            viName = `Page of ${suitNamesVI[suit]}`;
        } else if (i === 12) {
            name = `Knight of ${suit}`;
            viName = `Knight of ${suitNamesVI[suit]}`;
        } else if (i === 13) {
            name = `Queen of ${suit}`;
            viName = `Queen of ${suitNamesVI[suit]}`;
        } else if (i === 14) {
            name = `King of ${suit}`;
            viName = `King of ${suitNamesVI[suit]}`;
        }

        cards.push({
            id: `${name.toLowerCase().replace(/ /g, '-')}`,
            number: i.toString(),
            name,
            viName,
            keyword: `Thông điệp về ${suit.toLowerCase()}...`,
            image: `${BASE_IMAGE_URL}${prefix}${numStr}.jpg`,
            suit
        });
    }
    return cards;
};

export const WANDS = generateMinorArcana('Wands', 'w');
export const CUPS = generateMinorArcana('Cups', 'c');
export const SWORDS = generateMinorArcana('Swords', 's');
export const PENTACLES = generateMinorArcana('Pentacles', 'p');

export const TAROT_CARDS = [
    ...MAJOR_ARCANA,
    ...WANDS,
    ...CUPS,
    ...SWORDS,
    ...PENTACLES
];
