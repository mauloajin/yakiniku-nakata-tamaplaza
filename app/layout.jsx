import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "焼肉なかた たまプラーザ店｜川崎・菅生", "description": "川崎・菅生、JAMビル1階の焼肉なかた。テーブル席やペア席を備え、アラカルト・コース・食べ放題から選べます。土日祝は11時から、お昼の焼肉にも。", "alternates": {"canonical": "https://yakiniku-nakata-tamaplaza.vercel.app/"}, "openGraph": {"title": "焼肉なかた たまプラーザ店｜川崎・菅生", "description": "川崎・菅生、JAMビル1階の焼肉なかた。テーブル席やペア席を備え、アラカルト・コース・食べ放題から選べます。土日祝は11時から、お昼の焼肉にも。", "url": "https://yakiniku-nakata-tamaplaza.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://yakiniku-nakata-tamaplaza.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "焼肉なかた たまプラーザ店｜川崎・菅生", "description": "川崎・菅生、JAMビル1階の焼肉なかた。テーブル席やペア席を備え、アラカルト・コース・食べ放題から選べます。土日祝は11時から、お昼の焼肉にも。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"焼肉なかた たまプラーザ店｜川崎菅生 焼肉", openGraph:{...originalMetadata.openGraph,title:"焼肉なかた たまプラーザ店｜川崎菅生 焼肉"},twitter:{...originalMetadata.twitter,title:"焼肉なかた たまプラーザ店｜川崎菅生 焼肉"}};
