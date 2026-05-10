import { Helmet } from "react-helmet-async";

interface SEOProps {
    title: string;
    description: string;
    keywords?: string;
    ogImage?: string;
    ogType?: string;
    canonical?: string;
}

export function SEO({
    title,
    description,
    keywords,
    ogImage = "/og-image.jpg",
    ogType = "website",
    canonical,
}: SEOProps) {
    const fullTitle = `${title} | NEXTGEN DIGITAL`;

    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content={ogType} />
            <meta property="og:image" content={ogImage} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />
            {canonical && <link rel="canonical" href={canonical} />}
        </Helmet>
    );
}